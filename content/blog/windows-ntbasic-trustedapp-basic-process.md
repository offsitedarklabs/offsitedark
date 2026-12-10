---
title: "NtBasic and TrustedApp: taking apart the 29-syscall basic process in Windows build 29716"
slug: "windows-ntbasic-trustedapp-basic-process"
date: 2026-12-10
type: research
category: reversing
tags: [windows, internals, ntbasic, trustedapp, sandboxing, syscalls, malware, edr, chromium]
excerpt: "What public reverse engineering of Windows Insider build 29716 shows about the new NtBasic and TrustedApp subsystems: a separate 29-call kernel syscall table, parent-supplied DLLs, no file opens, Microsoft's Chromium sandbox work, and what is still unconfirmed."
draft: false
wip: false
---

Last edited: 2026-12-10

Windows Insider build 29716 ships a new kind of user-mode process. It does not load `ntdll.dll` or `kernel32.dll`. It loads `bpdll.dll` and `ben.dll` out of a new `System32\BasicProcess` folder, and the kernel gives it its own system call table with 29 entries. The kernel's subsystem enum also grew from two values (Win32, WSL) to four (Win32, WSL, NtBasic, TrustedApp).

Credit where it belongs: [Yarden Shafir](https://x.com/yarden_shafir) (vulnerability researcher at Vigilant Labs and an instructor at Winsider) found the new subsystem types and posted the first details, and [vx-underground](https://x.com/vxunderground) got it in front of everyone and was first to point out the separate syscall table. [@XenoPanther](https://x.com/XenoPanther) spotted the `basicprocess` folder a month earlier. Everything below that is marked confirmed comes from their public reverse engineering of preview binaries, plus a few other researchers credited where they appear. Microsoft has not said anything officially about it in Windows release notes, docs, or blogs. The one public trace from Microsoft is engineering work in the Chromium repo, covered below.

This post covers what was found, how the pieces fit, where it sits in the long history of NT subsystems and sandboxes, what it does and does not mean for malware and EDR, and how to check it yourself.

## TL;DR

- **Build:** Windows 11 Insider Experimental (Future Platforms) Preview Build 29716.1001, released December 4, 2026. The Windows Server vNext (2028) preview also carries build number 29716 ([Windows Forum](https://windowsforum.com/news/windows-server-2028-preview-build-29716-lsass-crash-risk-and-upgrade-warnings.455790/)). The `basicprocess` folder first showed up in build 29704.
- **What it is:** an opt-in, parent-created, heavily restricted process type. A "basic process" gets `bpdll.dll` (Basic Process Runtime) in place of ntdll, `ben.dll` (Basic Environment) in place of kernel32, and 29 `NtBp*` system calls dispatched through `KiBasicServiceTable`.
- **What it can do:** memory management, threads, waits and events, exceptions and APCs, TLS, read and write on handles it was given, and loading only the DLLs its creator pre-approved.
- **What it cannot do:** open or create files, touch the registry, create or open processes, create sections, send IOCTLs, or become a GUI thread.
- **"Default" is not confirmed.** vx-underground's first post said processes "may now default to NTBASIC." Yarden Shafir says she has seen nothing default to it and does not expect anything to, and vx-underground later clarified it meant "if." The decompiled creation path shows the creator has to ask for it with a process attribute.
- **TrustedApp is the big unknown.** A "trusted app" process attribute has been in the community phnt headers since October 2022 and in Microsoft's Win32 metadata, and a matching process flag showed up with 24H2. What is new in 29716 is a TrustedApp value in the subsystem enum. Nobody has published how it behaves.
- **Chromium is the first visible customer.** A Chromium bug titled "Windows basic sandbox", filed in July 2026 by a Microsoft engineer, tracks Microsoft-authored code that audits Chromium processes against a "Basic Process API" allowlist. That's the strongest public hint about what this is for.
- **It will not break "99.9% of malware" in its current form.** Existing Win32 programs, malware included, run exactly as before. It matters for what Microsoft (and maybe others) choose to run inside it.

## Timeline

All times Central (CST).

| When | Who | What |
|---|---|---|
| Nov 6, 2026, 1:29 PM | @XenoPanther | Build 29704 change notes: new `System32\basicprocess` folder with `ben.dll` (Basic Environment) and `bpdll.dll` (Basic Process Runtime). [post](https://x.com/XenoPanther/status/2118787839207092657) |
| Dec 4, 2026 | Microsoft | Releases build 29716.1001 to the Experimental (Future Platforms) channel. The release notes cover RDMA over USB4 and say nothing about basic processes. [notes](https://learn.microsoft.com/en-us/windows-insider/release-notes/experimental-future-platforms/preview-build-29716-1001) |
| Dec 9, 4:56 PM | Yarden Shafir | "Strange new NtBp* functions added to ntoskrnl.exe in 29716": mostly wrappers around Nt* functions, not in the normal syscall table, not exported, no ntdll stub. [post](https://x.com/yarden_shafir/status/2130798786520002752) |
| Dec 9, 5:40 PM | Yarden Shafir | Ties the NtBp* functions to the basic process feature: `bpdll.dll` has syscall stubs for all of them. [post](https://x.com/yarden_shafir/status/2130809822446862349) |
| Dec 9, 6:03 PM | Yarden Shafir | "Looks like preview builds add 2 (!!) new subsystem types: NtBasic and TrustedApp." Posts the new `SUBSYSTEM_INFORMATION_TYPE` enum and the 29 exports. [post](https://x.com/yarden_shafir/status/2130815660834070545) |
| Dec 9, 10:53 PM | @AzakaSekai_ | The feature package is `Microsoft-Windows-Kernel-Package-BasicProcess-Package`. [post](https://x.com/AzakaSekai_/status/2130888668177146188) |
| Dec 9, 11:45 PM | vx-underground | The viral post. [post](https://x.com/vxunderground/status/2130901731080847623) |
| Dec 10, 1:22 AM | vx-underground | Hands-on notes: what basic processes cannot do, the DLL allow-list, and `KiBasicServiceTable`. [post](https://x.com/vxunderground/status/2130926199756964237) |
| Dec 10, 10:10 AM to 12:44 PM | Yarden Shafir | A 12-post thread with decompiled kernel and loader code. [thread start](https://x.com/yarden_shafir/status/2131058933196619967) |
| Dec 10, 12:49 PM | Alex Ionescu | "You will see a lot of similarity between what Basic VBS Enclaves can do and this ;-)" [post](https://x.com/aionescu/status/2131098979027001775) |
| Dec 10, 3:10 PM | @ciphwall | Points to Chromium issue 533049438, "Windows basic sandbox". Yarden: "Looks like chrome might be the right answer." [post](https://x.com/ciphwall/status/2131134512218181888), [reply](https://x.com/yarden_shafir/status/2131138194636976183) |
| Dec 10, 3:23 PM | @5mukx | Independent look at the 29716 kernel: `KiBasicServiceTable` has 29 entries, and the syscall entry path picks it from per-thread state. [post](https://x.com/5mukx/status/2131137856626463125) |

## What was actually found

### Two new subsystem types

`NtQueryInformationProcess` with `ProcessSubsystemInformation` (class 75) has returned a `SUBSYSTEM_INFORMATION_TYPE` since Windows 10 Redstone 2. Public headers like [phnt](https://github.com/winsiderss/phnt/blob/master/ntpsapi.h) still list two values. Yarden's dump of the 29716 type information shows four ([image](https://x.com/yarden_shafir/status/2130815660834070545/photo/1)):

```c
typedef enum _SUBSYSTEM_INFORMATION_TYPE
{
    SubsystemInformationTypeWin32 = 0,
    SubsystemInformationTypeWSL = 1,
    SubsystemInformationTypeNtBasic = 2,
    SubSystemInformationTypeTrustedApp = 3,   // capitalization as shown in the dump
    MaxSubsystemInformationType = 4,
} SUBSYSTEM_INFORMATION_TYPE, *PSUBSYSTEM_INFORMATION_TYPE;
```

The WSL value exists because WSL1 runs Linux binaries as pico processes. Two new values next to it mean the kernel now tracks two more process "personalities."

### The BasicProcess directory

```
C:\Windows\System32\BasicProcess\
    ben.dll     Basic Environment         (the kernel32 role)
    bpdll.dll   Basic Process Runtime     (the ntdll role)
```

The file descriptions come from XenoPanther's 29704 notes. The "replaces kernel32 / replaces ntdll" mapping comes from Yarden and vx-underground. Another researcher, @nuf_cc, reports that `bpdll.dll` is mapped by the kernel as a system DLL (through `PsMapSystemDlls`, the same path that maps ntdll) ([post](https://x.com/nuf_cc/status/2131145306351759427)). That's one person's observation and hasn't been confirmed by anyone else yet.

### The 29 system calls

This is the full table as dumped from the 29716 kernel in Yarden's WinDbg session ([image](https://x.com/yarden_shafir/status/2131075128134164524/photo/1)). The index is the system service number inside the basic table. The same 29 names are the `NtBp*` exports of `bpdll.dll` (ordinals 21 to 49, [image](https://x.com/yarden_shafir/status/2130815660834070545/photo/2)). @5mukx independently dumped the table from the 29716 `ntoskrnl.exe` and also counts 29 entries ([post](https://x.com/5mukx/status/2131137856626463125)).

| SSN | Function | Area |
|---|---|---|
| 0x00 | NtBpAllocateVirtualMemoryEx | memory |
| 0x01 | NtBpFreeVirtualMemory | memory |
| 0x02 | NtBpMapViewOfSectionEx | memory (existing sections only) |
| 0x03 | NtBpUnmapViewOfSectionEx | memory |
| 0x04 | NtBpProtectVirtualMemory | memory |
| 0x05 | NtBpQueryVirtualMemory | memory (filtered info classes) |
| 0x06 | NtBpTerminateProcess | process |
| 0x07 | NtBpTerminateThread | thread |
| 0x08 | NtBpCreateThreadEx | thread |
| 0x09 | NtBpManageProcessDynamicFunctionTable | unwind data / JIT |
| 0x0a | NtBpZeroTlsCellThread | TLS |
| 0x0b | NtBpGetCurrentProcessorNumberEx | misc |
| 0x0c | NtBpQueryPerformanceCounter | time |
| 0x0d | NtBpAlertThreadByThreadIdEx | sync |
| 0x0e | NtBpWaitForAlertByThreadId | sync |
| 0x0f | NtBpResetEvent | sync |
| 0x10 | NtBpSetEventEx | sync |
| 0x11 | NtBpWaitForSingleObject | sync |
| 0x12 | NtBpWaitForMultipleObjects | sync |
| 0x13 | NtBpTestAlert | APC |
| 0x14 | NtBpContinueEx | exceptions / APC |
| 0x15 | NtBpRaiseException | exceptions |
| 0x16 | NtBpClose | handles |
| 0x17 | NtBpReadFile | I/O on given handles |
| 0x18 | NtBpWriteFile | I/O on given handles |
| 0x19 | NtBpDelayExecution | time |
| 0x1a | NtBpFlushInstructionCache | memory |
| 0x1b | NtBpFlushBuffersFile | I/O on given handles |
| 0x1c | NtBpManageProcessTlsInformation | TLS |

Here is what's missing, and that list matters more than the table: there is no `NtCreateFile` or `NtOpenFile`, no registry calls, no `NtCreateUserProcess` or `NtOpenProcess`, no `NtCreateSection`, no `NtDeviceIoControlFile`, no `NtDuplicateObject`, no `NtQuerySystemInformation`, and no `NtCreateEvent`. Reading the table, apart from threads, a basic process has no syscall that creates a new handle to anything. Every file, event, and section it touches has to come from outside.

For scale, Microsoft Research's Drawbridge picoprocess, the closest ancestor I know of, exposed "a closed set of 45 downcalls" ([Drawbridge project page](https://www.microsoft.com/en-us/research/project/drawbridge/)). The normal x64 Win32 table has several hundred entries before you count win32k.

### Wrappers with allow-lists, not just renamed syscalls

In Yarden's words, Microsoft is "choosing an 'explicit allow' instead of 'explicit deny' model (like they did with enclaves)" ([post](https://x.com/yarden_shafir/status/2131068706474393786)). Her decompiled examples show it:

- `NtBpManageProcessTlsInformation` calls `NtSetInformationProcess` with the handle hardcoded to `-1` (the current process) and the class hardcoded to `ProcessTlsInformation`. One operation, on self only.
- `NtBpManageProcessDynamicFunctionTable` passes the caller's handle through to `NtSetInformationProcess` with the class fixed to `ProcessDynamicFunctionTableInformation`. That is the class JITs use to register unwind data.
- `NtBpZeroTlsCellThread` calls straight into `PsZeroTlsCellThread`.
- `NtBpQueryVirtualMemory` accepts only `MemoryInformationClass` values 0, 2, 3, 4, 6, 7, and 14 (basic, mapped filename, region, working set ex, image, region ex, image extension). Anything else gets `STATUS_INVALID_PARAMETER_3`.

So the boundary is two layers deep: a short table, and filtering inside each entry.

### No GUI, ever

There is no basic process equivalent of `user32.dll` or `win32u.dll`. In 29716, `PsConvertToGuiThread` checks a bit in the process object and refuses ([post](https://x.com/yarden_shafir/status/2131063683392651695), [image](https://x.com/yarden_shafir/status/2131063683392651695/photo/1)):

```c
Process = CurrentThread->ApcState.Process;
// thread in BasicProcess cannot be converted to GUI thread
if ((Process->Flags4 & 0x10) != 0)
    return STATUS_INVALID_SYSTEM_SERVICE;
```

Every first call into win32k goes through that conversion, so the whole win32k syscall surface is closed off. WSL1 pico processes have the same limit.

### How a basic process gets created and loads code

This is the part that answers the "does everything default to it" question. Per Yarden ([8/12](https://x.com/yarden_shafir/status/2131085699432722797), [9/12](https://x.com/yarden_shafir/status/2131093877138530426)) and vx-underground, with independent confirmation of the attribute numbers from @5mukx and @nuf_cc:

1. The **creator** passes a process attribute. In Win32 it's `ProcThreadAttributeBasicProcess` (37 in her local types). The kernel-side `PS_ATTRIBUTE_NUM` value is `PsAttributeBasicProcess` (35). @5mukx reports that KernelBase checks the structure size and converts attribute 37 into kernel attribute 35, passed to `NtCreateUserProcess` as `0xA0023`, and @nuf_cc says setting `0xA0023` directly does create an NtBasic process. Yarden confirmed that's the attribute ([post](https://x.com/yarden_shafir/status/2131150465266327633)).
2. The attribute holds a `PROCESS_CREATION_BASIC_PROCESS` structure: a version, flags, a module count, and an array of `{ ImageSectionHandle, BaseDllName }` pairs. The parent creates the image sections and names them.
3. In the kernel, `PspCaptureBasicProcessAttribute` validates the size (at least 16 bytes plus 24 per module in the kernel's packed copy), then references each section handle with `ObReferenceObjectByHandleWithTag`, asking for `SECTION_MAP_EXECUTE` and checking access in the caller's previous mode. In the decompiled 29716 code, a non-zero value in the first 64 bits (version and flags read together) gets rejected with `STATUS_INVALID_PARAMETER`.
4. `PspFixupBasicProcessAttribute` then opens each section by pointer with access `0xD` (query, map read, map execute) and writes the new handle values back into the attribute copy. Yarden describes this as the kernel duplicating the parent's handles into the basic process.
5. Inside the child, `bpdll.dll`'s loader (`LdrpLoadBasicProcessDll`) builds the loader table entry from the name the parent supplied and maps the image with `LdrpMapDllWithSectionHandle`. `LoadLibraryW` in `ben.dll` and `LdrLoadDll` in `bpdll.dll` return `STATUS_DLL_NOT_FOUND` for anything not on that list (vx-underground).

The structures as Yarden recovered them ([images](https://x.com/yarden_shafir/status/2131085699432722797)):

```c
typedef struct _PROCESS_CREATION_BASIC_PROCESS_MODULE {
    void*          ImageSectionHandle;  // 0x00
    const wchar_t* BaseDllName;         // 0x08
} PROCESS_CREATION_BASIC_PROCESS_MODULE;

typedef struct _PROCESS_CREATION_BASIC_PROCESS {
    unsigned long  BasicProcessVersion; // 0x00
    unsigned long  Flags;               // 0x04
    unsigned long  ModuleCount;         // 0x08
    PROCESS_CREATION_BASIC_PROCESS_MODULE* Modules; // 0x10
} PROCESS_CREATION_BASIC_PROCESS;       // size 0x18
```

Her list of consequences ([10/12](https://x.com/yarden_shafir/status/2131095909329215853)):

1. No module dependencies
2. No hotpatching
3. No DLL hijacking against basic processes
4. No KnownDlls tricks once the process exists
5. No signature checks on loaded DLLs, unless the parent did them when it created the section

Point 5 is easy to skim past. Trust sits entirely with the parent. The basic process runs whatever image sections it was handed.

### File I/O without file opens

`bpdll.dll` has `NtBpReadFile`, `NtBpWriteFile`, and `NtBpFlushBuffersFile`, but no way to open anything. `ben.dll` exports `ReadFile`, `WriteFile`, `MapViewOfFile` and friends ([image](https://x.com/yarden_shafir/status/2131062498816356576/photo/2)). Yarden's read: handles come from the parent, and file reads, writes, and mapped views are "how a basic process communicates with the outside world" ([4/12](https://x.com/yarden_shafir/status/2131062498816356576)).

That's a broker model. The parent holds the capabilities, and the child gets a few handles and a few views.

### What Yarden thinks it's for

From her thread ([2/12](https://x.com/yarden_shafir/status/2131059366036115597), [11/12](https://x.com/yarden_shafir/status/2131096750631088275), [12/12](https://x.com/yarden_shafir/status/2131097743687065997)):

> I don't expect anything to default to this or for this mode to be forced on any process. New subsystem usually means new type of program, like WSL was in Windows 10. This feels like another pico-like thing, that will run non-win32 code.

> I believe this will be used for very minimal, single purpose processes, and communicate with a parent/broker process via file reads and writes. Maybe it's meant for local AI models? Or something like the chrome renderer process? Can't say yet.

vx-underground's own follow-ups: "They already had something similar to this with Windows AppContainer. This looks like an extension of this with native processes" ([post](https://x.com/vxunderground/status/2130929612049838082)), and on defaults, "I phrased it awkwardly. I meant, IF IT DEFAULTS TO NTBASIC... What I suspect is there may be GPO which may make some processes go to NTBASIC. But I'm not sure too." ([post](https://x.com/vxunderground/status/2131064193747165363)).

Later on Dec 10 she added that nothing creates a basic process yet, but "there's good reasons to think this will be used for the chrome renderer" ([post](https://x.com/yarden_shafir/status/2131146280873455826)). The next section is why.

## The Chromium connection

The best evidence so far about who will use this is public, in the Chromium tracker. @ciphwall [found it](https://x.com/ciphwall/status/2131134512218181888) and Yarden [agreed](https://x.com/yarden_shafir/status/2131134944978280555) it looks right.

- **The bug.** [Chromium issue 533049438](https://issues.chromium.org/issues/533049438) is titled "Windows basic sandbox." It was filed July 9, 2026 by a microsoft.com account, has the component "Internals>Sandbox>Basic Process", and Microsoft and Chromium engineers are on the cc list.
- **The code.** Changes under that bug add `sandbox/win/tests/basic_process/` to Chromium. Microsoft engineers wrote them. Chromium engineers (Nico Weber, Will Harris) reviewed some, and Microsoft colleagues reviewed others. The first merged one ([CL 8307274](https://chromium-review.googlesource.com/c/chromium/src/+/8307274), Sept 15, 2026) adds an echo service test "utilizing basic process APIs." Later ones audit Blink web test renderers "to measure the API surface of renderers for basic process" ([CL 8641501](https://chromium-review.googlesource.com/c/chromium/src/+/8641501), still open) and prepare for "long, parallel workloads such as Blink web tests" ([CL 8671142](https://chromium-review.googlesource.com/c/chromium/src/+/8671142)).
- **What it actually is.** The [README](https://chromium.googlesource.com/chromium/src/+/main/sandbox/win/tests/basic_process/README.md) describes `apifw.dll`, a shim that rewrites a binary's imports to check its Windows API use "against the Basic Process API surface." It says plainly that the shim "does not provide a security boundary." It's an audit tool to find out what Chromium code would break inside a basic process, not the sandbox itself.
- **The allowlist.** [`basic_sandbox.def`](https://chromium.googlesource.com/chromium/src/+/main/sandbox/win/tests/basic_process/basic_sandbox.def) calls itself "the in-repo source of truth for the set of Windows APIs that are reachable inside the basic process." It lines up with what Yarden found: heap, virtual memory, threads, waits, TLS and FLS, exceptions, `ReadFile`/`WriteFile` on existing handles, `MapViewOfFile`, and no `CreateFile`, registry, or process creation. `LoadLibraryW` and `LoadLibraryExW` are listed with the note "lpLibFileName must name a pre-staged DLL." The November 2026 update ([CL 8812721](https://chromium-review.googlesource.com/c/chromium/src/+/8812721)) says "The set of APIs provided by Windows is being updated."

So the work predates the Insider build by months, and Microsoft is doing it in the open in Chromium. That fits Edge as well as Chrome, since both run on Chromium. None of this says when or whether a shipping browser will run renderers as basic processes. It strongly suggests the design target is a browser-style sandboxed child, not a default mode for ordinary programs.

## TrustedApp: what is and isn't known

This is where most of the online takes run ahead of the evidence. Here is everything public:

- **The enum value.** `SubSystemInformationTypeTrustedApp = 3` in the 29716 kernel's type info (Yarden). That is new.
- **The process attribute is not new.** `ProcThreadAttributeTrustedApp = 29` has been in phnt since October 2022 ([phnt ntpsapi.h](https://github.com/winsiderss/phnt/blob/master/ntpsapi.h), [commit 7c1adb8, Oct 13, 2022](https://github.com/winsiderss/phnt/commit/7c1adb8a7391939dfd684f27a37e31f18d303944)), and the `PROC_THREAD_ATTRIBUTE_TRUSTED_APP` macro was added in the 24H2 sync ([commit 2b70847, June 24, 2024](https://github.com/winsiderss/phnt/commit/2b70847be7f731126fba453568e2cfbf560614bf)). It is also in Microsoft's Win32 metadata projected into Rust ([windows-sys](https://docs.rs/windows-sys/latest/windows_sys/Win32/System/Threading/constant.ProcThreadAttributeTrustedApp.html)) and Dart. It also shows in Yarden's 29716 `PROC_THREAD_ATTRIBUTE_NUM` dump.
- **A process flag since 24H2.** phnt documents an `IsTrustedApp` bit in `PROCESS_EXTENDED_BASIC_INFORMATION`, marked "since 24H2."
- **A system information class.** `SystemTrustedAppsRuntimeInformation` returns a `Supported` bit and a `RemoteBreakingRoutine` pointer ([NtDoc](https://ntdoc.m417z.com/system_trustedapps_runtime_information)). It entered phnt in the same June 2024 sync. NtDoc says "No description available," and I found no public explanation of it.

So "trusted app" as a process concept existed before 29716. What 29716 adds is a subsystem identity for it. Nobody has published how a process becomes a TrustedApp, what it can do that a Win32 process can't, or whether signing is involved. The common guess (signed code runs as TrustedApp, unknown code runs as NtBasic) is a guess. One reply under vx-underground's post asked exactly that ([post](https://x.com/aixxd80/status/2131020705924026506)), and nobody has answered it with evidence.

vx-underground also said the feature is "part of their OutsideIn architecture thingie" ([post](https://x.com/vxunderground/status/2131071057234686142)). OutsideIn is real. It's an undocumented anti-tamper protection that two people have written up. Samuel at Vespalec published on December 1, reversing ntoskrnl 10.0.26100.9974 (24H2 or later, updated since around September 2026). He shows it enabled through process attribute 36 (`ProcThreadAttributeIsolationConfiguration`), with an app SID built from a SHA-256 of the image file plus its volume serial and file ID, and `RequireSigning` and `RequireSignedLibraries` policy bits ([Vespalec](https://vespalec.com/blog/outside-in/)). Yarden published her own write-up on December 8 ([Winsider blog](https://windows-internals.com/outside-in-protection-application-security-in-the-ai-era/)). She ties it to 26H2 and to securing AI agents. She also derives the app SIDs from the package identity in the token and says only packaged apps can use it. The two write-ups don't agree on how the identity is computed or who can use it, so check both before you rely on either. Her post also explains attribute 33 (`ContainmentConfiguration`): it lets an AppContainer run at a custom integrity level. Attributes 33 to 37 in Yarden's list (`ContainmentConfiguration`, `DesktopAppIdentityPolicy`, `SecurityEnvironment`, `IsolationConfiguration`, `BasicProcess`) all look like the same isolation push. Her OutsideIn post doesn't mention TrustedApp or basic processes. But nobody has published a code-level link between OutsideIn, TrustedApp, and NtBasic. Treat it as a lead, not a fact.

## Where this sits in NT history

### NT was built for subsystems

NT shipped in 1993 with three environment subsystems on one kernel: Win32, OS/2 1.x character mode, and POSIX. Each one had a user-mode server (`csrss.exe` for Win32, `os2ss.exe`, `psxss.exe`) and client DLLs that turned the environment's API into native `Nt*` calls through `ntdll.dll`. OS/2 went away after Windows 2000. POSIX turned into Interix, Services for UNIX, and the Subsystem for UNIX-based Applications, and was gone by Windows 8.1. *Windows Internals, 7th Edition, Part 1* (Yosifovich, Ionescu, Russinovich, Solomon), chapter 2, is the standard reference.

The PE format still carries that design. The optional header's `Subsystem` field tells the loader which environment an image wants ([PE format](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format)):

| Value | Constant |
|---|---|
| 1 | IMAGE_SUBSYSTEM_NATIVE |
| 2 | IMAGE_SUBSYSTEM_WINDOWS_GUI |
| 3 | IMAGE_SUBSYSTEM_WINDOWS_CUI |
| 5 | IMAGE_SUBSYSTEM_OS2_CUI |
| 7 | IMAGE_SUBSYSTEM_POSIX_CUI |
| 9 | IMAGE_SUBSYSTEM_WINDOWS_CE_GUI |
| 10 to 13 | EFI application, boot driver, runtime driver, ROM |
| 14 | IMAGE_SUBSYSTEM_XBOX |
| 16 | IMAGE_SUBSYSTEM_WINDOWS_BOOT_APPLICATION |

No public analysis says whether NtBasic or TrustedApp got a new PE subsystem value. Based on the creation path above, basic processes are chosen by the parent's attribute, not by a header field. That is one of the things to check (commands below).

One key difference from the old subsystems: OS/2 and POSIX processes still made syscalls through the same kernel table as everyone else. Their restrictions were in user mode. NtBasic puts the restriction in the kernel dispatch path, with its own table and limit (`KiBasicServiceTable`, `KiBasicServiceLimit`).

### Drawbridge, minimal processes, pico processes

The closest ancestor is Microsoft Research's Drawbridge: a picoprocess ("a process-based isolation container with a minimal kernel API surface") plus a library OS, "a version of Windows enlightened to run efficiently within a picoprocess" ([Drawbridge](https://www.microsoft.com/en-us/research/project/drawbridge/); Porter, Boyd-Wickizer, Howell, Olinsky, Hunt, "Rethinking the Library OS from the Top Down," ASPLOS 2011).

The Windows kernel team productized it in two layers ([Pico Process Overview, WSL blog](https://learn.microsoft.com/en-us/archive/blogs/wsl/pico-process-overview)):

- **Minimal process:** an empty user address space. No ntdll mapped, no PEB, no initial thread, no shared user data. Memory Compression and VBS use these.
- **Pico process:** a minimal process with a kernel-mode pico provider that receives every syscall and exception. WSL1's `lxss.sys` and `lxcore.sys` used this to model the Linux ABI.

That same post says the kernel team saw pico processes as part of a "longer-term strategy to bring back the idea of subsystems." NtBasic reads like the next step. A basic process does have a runtime (bpdll) with its own loader that builds normal loader table entries, so it is not a minimal process. But it gets a kernel-defined, closed ABI the way a pico process does, without a separate provider driver. Yarden's "pico-like" label fits.

### VBS enclaves and IUM trustlets

Alex Ionescu pointed straight at Basic VBS enclaves, and Yarden said she first assumed this was an extension of them. The parallel holds up:

- **IUM trustlets** run in VTL1 and get their syscalls marshalled to the VTL0 kernel. `LsaIso.exe` from Credential Guard is the best-known one ([IUM processes](https://learn.microsoft.com/en-us/windows/win32/procthread/isolated-user-mode--ium--processes), [Credential Guard](https://learn.microsoft.com/en-us/windows/security/identity-protection/credential-guard/how-it-works)).
- **VBS enclaves** let apps load a DLL into VTL1 with a tiny runtime. Microsoft's dev guide limits enclave code to `vertdll.lib`, `bcrypt.lib`, and the enclave CRT, and says "No other platform libraries are supported within VBS enclaves" ([VBS enclaves dev guide](https://learn.microsoft.com/en-us/windows/win32/trusted-execution/vbs-enclaves-dev-guide)).

The pattern is the same: a stripped runtime, an explicit allow list, and a host process that feeds the isolated code. The difference is that basic processes run in normal VTL0 user mode. The boundary is the syscall table, not the hypervisor. A kernel bug reachable from those 29 calls still means game over, which isn't true for VTL1.

## How it compares to mitigations you already know

| Mechanism | What it restricts | Scope | How it differs from NtBasic |
|---|---|---|---|
| Win32k lockdown (`DisallowWin32kSystemCalls` in [System Call Disable Policy](https://learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-process_mitigation_system_call_disable_policy)) | All win32k calls, plus `DisallowFsctlSystemCalls` for most FSCTLs | Per process | Deny-list on top of the full NT table. NtBasic is an allow-list of 29 |
| ACG and CIG ([dynamic code](https://learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-process_mitigation_dynamic_code_policy), [signature policy](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-setprocessmitigationpolicy)) | New executable memory, and which images can load | Per process | Code integrity, not capability. A basic process loads only parent-supplied sections, but nothing published says ACG applies by default |
| [AppContainer and LPAC](https://learn.microsoft.com/en-us/windows/win32/secauthz/appcontainer-isolation) | Access checks through capability SIDs and a low box token | Token | Full Win32 API, with object access denied. NtBasic takes the APIs away entirely |
| [Win32 app isolation](https://learn.microsoft.com/en-us/windows/win32/secauthz/app-isolation-overview) | AppContainer plus brokering for desktop apps | Packaged apps | Built for compatibility. NtBasic breaks compatibility on purpose |
| Chromium sandbox ([design doc](https://chromium.googlesource.com/chromium/src/+/HEAD/docs/design/sandbox.md)) | Restricted token, job, alternate desktop, win32k lockdown, and a broker for files | Renderer | Closest match in spirit. Chrome builds it out of many OS knobs, and NtBasic would make it one kernel mode |
| [Windows Sandbox](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/) | Everything, using a disposable VM | Whole desktop | Hypervisor boundary and much heavier |
| [Smart App Control](https://support.microsoft.com/en-us/topic/what-is-smart-app-control-285ea03d-fa88-4d56-882e-6698afdb7003) and [App Control for Business](https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/appcontrol) | Whether code may run at all | System policy | Allow or block. NtBasic is a third option: run, but with almost no reach |
| [Administrator protection](https://learn.microsoft.com/en-us/windows/security/application-security/application-control/administrator-protection/) | Just-in-time elevation with a separate admin identity | Elevation | Handles privilege. NtBasic handles capability below the normal user level |
| OutsideIn anti-tamper ([Vespalec](https://vespalec.com/blog/outside-in/)) | Who can open *this* process | Inbound | Protects a process from others. NtBasic protects others from the process |

The post-CrowdStrike angle comes up a lot, so here it is. Microsoft's Windows Resiliency Initiative said MVI partners would "start building their solutions to run outside the Windows kernel," so that "security products like anti-virus and endpoint protection solutions can run in user mode just as apps do," with a private preview of the Windows endpoint security platform going to MVI partners the following month, July 2025 ([Windows Experience Blog, June 26, 2025](https://blogs.windows.com/windowsexperience/2025/06/26/the-windows-resiliency-initiative-building-resilience-for-a-future-ready-enterprise/)). Security vendors need *more* reach than a basic process gets, not less, so nothing public ties NtBasic to that effort. But a platform where risky parsing (file scanning, model inference, untrusted content) runs in a 29-syscall worker under a broker is the obvious direction. That last sentence is my opinion, not a finding.

## What it means for malware

### The "99.9% of malware breaks" claim

vx-underground's original post was conditional: if untrusted or unsigned processes default to NtBasic, most malware breaks. That condition has no support in 29716:

- Basic processes exist only when a creator passes `ProcThreadAttributeBasicProcess` with a module list. Double-clicking an EXE does not produce one.
- Nobody has observed any process running as NtBasic on a stock 29716 install (Yarden, [post](https://x.com/yarden_shafir/status/2131054573087490328)).
- Microsoft's Win32 compatibility record makes a forced switch for existing apps very unlikely. Several replies made the same point ([example](https://x.com/ahm3dgg/status/2131067920356688359)).

If the condition did hold, the claim would be fair. A basic process can't load `ntdll` or `kernel32`, can't open files, can't spawn, and can't persist. Almost every loader, stealer, and RAT relies on all of those.

### Direct and indirect syscalls

Hell's Gate (am0nsec and smelly__vx, [repo](https://github.com/am0nsec/HellsGate)), Halo's Gate ([Sektor7](https://blog.sektor7.net/#!res/2021/halosgate.md)), SysWhispers2 and 3 ([2](https://github.com/jthuraisamy/SysWhispers2), [3](https://github.com/klezVirus/SysWhispers3)), and indirect-syscall loaders all assume the same thing. They pull system service numbers out of `ntdll`, or out of a hardcoded table, and execute `syscall` themselves to get around user-mode hooks.

In a basic process:

- There's no `ntdll` to parse. `bpdll` stubs carry basic-table SSNs.
- The kernel dispatches through `KiBasicServiceTable` and bounds the number with `KiBasicServiceLimit`. A Win32 SSN either lands on an unrelated `NtBp*` entry (on current x64 builds Win32 SSN 0 is `NtAccessCheck`, and basic SSN 0 is `NtBpAllocateVirtualMemoryEx`) or falls past the 29-entry limit.
- Win32k numbers die at `PsConvertToGuiThread`.

One reply asked whether skipping `bpdll` and calling `syscall` directly gets around the limit ([post](https://x.com/Silver15987/status/2130907291096621097)). Based on the published table and limit symbols, no: the restriction is on the kernel side. @5mukx has since described the dispatch path: the kernel marks the process at creation, copies the mark to each thread, and the 64-bit syscall entry checks the thread state and picks the basic descriptor, so "code already running inside the basic proc cannot switch itself to the normal table" ([post](https://x.com/5mukx/status/2131137856626463125)). That's a written description with a symbol dump, not published disassembly of the check, so confirm it in a debugger before you rely on it.

### API hashing and unhooking

Walking the PEB to find `kernel32` by hash, or remapping a clean `ntdll` from `\KnownDlls` or disk, has no target here. There's no kernel32 or ntdll, KnownDlls tricks don't apply, and you can't open a file to read a clean copy. Unhooking is mostly moot anyway, because EDR hook DLLs can't load into a basic process unless the creator puts them on the list.

### What still works inside a basic process

Be honest about this one. `NtBpAllocateVirtualMemoryEx`, `NtBpProtectVirtualMemory`, and `NtBpCreateThreadEx` are all there, so a basic process can allocate, change protection, and run code in its own address space. Nothing published says ACG is enforced. Traceix's read matches: in-memory payloads stay viable, and reaching outside is the hard part ([post](https://x.com/usetraceix/status/2131092384230363312)). "Code execution" and "being able to do something with it" become two separate problems.

### Likely escape and abuse paths (speculative)

None of these have been shown. They're the obvious places to look:

1. **Over-powered handles from the parent.** The child can read and write whatever handles it's given. If a broker hands over a writable handle to a sensitive file, a pipe to a privileged service, or anything wider than it needs, a compromised child inherits that power. It's the classic confused-deputy problem.
2. **The broker.** Shared views and file I/O are the IPC channel. Parsing bugs in the parent's handling of child-written data are the standard sandbox escape (see every Chrome full chain).
3. **The 29 kernel paths.** It's a small surface, but it reaches the memory manager (`MapViewOfSectionEx`, `ProtectVirtualMemory`, `QueryVirtualMemory`), thread alerting, exception dispatch, and `ContinueEx`. A kernel bug in any of them is a full escape, because there is no VTL boundary here.
4. **Approved modules.** vx-underground's point: if an allowed DLL wraps something with reach (vx-underground mentioned COM), the boundary is only as tight as that DLL. With no `NtAlpc*` or file-open syscalls in the table, it's unclear how COM would even work in there.
5. **Creating basic processes on purpose.** No privilege check on the attribute has been published. If any process can spawn a basic child, malware could use one as a low-visibility compute worker (for example a miner fed by pipes) that user-mode EDR hooks never see. Whether `NtBpReadFile` and `NtBpWriteFile` work on socket handles is untested.
6. **Interpreters and JITs.** vx-underground guessed this would break VM-based languages ([post](https://x.com/vxunderground/status/2130926199756964237)). The dynamic function table call and RWX-capable memory calls suggest Microsoft expects JIT-style code to run in there. An embedded interpreter whose files are pre-mapped by the parent looks workable.

## What it means for EDR and defenders

- **User-mode telemetry disappears for basic processes.** EDR DLL injection (APC injection on image load, AppInit-style, KnownDlls tricks) won't get a module into a basic process that isn't on the parent's list. Hooks on ntdll and kernel32 have nothing to hook ([md5sum's note](https://x.com/pol_md5sum/status/2130857680218824855)).
- **Kernel visibility should mostly remain.** Process and thread creation callbacks, image-load notifications for the mapped sections, handle callbacks, and minifilters still sit in the kernel. Whether ETW Threat Intelligence events fire for `NtBp*` memory operations is an open question, because some wrappers call `Mm*` routines directly (`NtBpQueryVirtualMemory` calls `MmQueryVirtualMemory`).
- **Enumeration.** phnt added a `SystemBasicProcessInformation` class in March 2026 whose records carry PID, parent PID, sequence number, and image name. phnt describes it only as "basic process information returned when enumerating processes," which could just mean a lightweight process list. Nobody has shown whether it has anything to do with NtBasic, so test it before you build on it.
- **Baseline it now.** Add `\Windows\System32\BasicProcess\ben.dll` and `bpdll.dll` image loads to your hunting baselines on Insider and lab machines. Alert on them, don't block. Microsoft says Experimental channel builds "shouldn't be seen as matched to any specific release of Windows."

## Check it yourself

Use a VM on Insider build 29716 or later. Experimental channel builds can be unstable.

**1. Files and signatures**

```powershell
Get-ChildItem C:\Windows\System32\BasicProcess | Format-Table Name, Length, LastWriteTime
Get-Item C:\Windows\System32\BasicProcess\*.dll | ForEach-Object { $_.VersionInfo } | Format-List FileDescription, FileVersion
Get-AuthenticodeSignature C:\Windows\System32\BasicProcess\*.dll
Get-FileHash C:\Windows\System32\BasicProcess\*.dll -Algorithm SHA256
```

**2. Exports, imports, and PE subsystem field** (from a VS Developer Command Prompt, [dumpbin reference](https://learn.microsoft.com/en-us/cpp/build/reference/dumpbin-reference))

```bat
dumpbin /exports C:\Windows\System32\BasicProcess\bpdll.dll | findstr /i "NtBp Ldr Rtl"
dumpbin /exports C:\Windows\System32\BasicProcess\ben.dll
dumpbin /imports C:\Windows\System32\BasicProcess\ben.dll
dumpbin /headers C:\Windows\System32\BasicProcess\bpdll.dll | findstr /i "subsystem"
dumpbin /headers C:\Windows\System32\BasicProcess\ben.dll   | findstr /i "subsystem"
```

Count the `NtBp*` exports (29 in 29716) and diff them on every new build. Check whether `ben.dll` imports anything besides `bpdll.dll`. Write down the subsystem values, because nobody has published them yet.

**3. Kernel side in WinDbg** (local kernel debugging or a VM kernel debug session, with public symbols)

```
x nt!KiBasic*
x nt!NtBp*
x nt!Psp*BasicProcess*
dd nt!KiBasicServiceLimit L1
dx ((int(*)[29])&nt!KiBasicServiceTable)->Select(o => (void(*)())(((__int64)&nt!KiBasicServiceTable) + (o >> 4))), x
dt nt!_EPROCESS Flags4
```

The `dx` line is Yarden's. x64 service tables store `offset << 4 | arg count`, so you shift right by 4 and add the table base. Change the 29 to whatever `KiBasicServiceLimit` reports on your build. Set breakpoints on `nt!PspCaptureBasicProcessAttribute` and `nt!PsConvertToGuiThread` to catch creation and the GUI check.

**4. Pull symbols for diffing**

```bat
symchk /r C:\Windows\System32\BasicProcess /s srv*C:\symbols*https://msdl.microsoft.com/download/symbols
symchk C:\Windows\System32\ntoskrnl.exe /s srv*C:\symbols*https://msdl.microsoft.com/download/symbols
```

**5. Is anything running as a basic process?** Query `ProcessSubsystemInformation` (75) for every PID and flag values 2 and 3:

```c
#include <windows.h>
#include <winternl.h>
#include <stdio.h>
#pragma comment(lib, "ntdll.lib")

int wmain(int argc, wchar_t** argv) {
    DWORD pid = (DWORD)_wtoi(argv[1]);
    HANDLE h = OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, FALSE, pid);
    if (!h) { printf("OpenProcess failed: %lu\n", GetLastError()); return 1; }
    ULONG type = 0xFFFFFFFF;
    NTSTATUS st = NtQueryInformationProcess(h, (PROCESSINFOCLASS)75, &type, sizeof(type), NULL);
    printf("pid %lu status 0x%08lx subsystem %lu (0 Win32, 1 WSL, 2 NtBasic, 3 TrustedApp)\n", pid, st, type);
    CloseHandle(h);
    return 0;
}
```

**6. Watch for loads.** In Process Monitor ([download](https://learn.microsoft.com/en-us/sysinternals/downloads/procmon)), filter on `Operation is Load Image` and `Path contains \BasicProcess\`. A matching Sysmon ImageLoad rule:

```xml
<ImageLoad onmatch="include">
  <ImageLoaded condition="contains">\System32\BasicProcess\</ImageLoaded>
</ImageLoad>
```

If you're comfortable writing a test harness, the next step is creating a basic process yourself. Per Yarden, the main image's imports have to be limited to `ben.dll`, `bpdll.dll`, and any modules the parent lists in the attribute ([post](https://x.com/yarden_shafir/status/2131150465266327633)). So build a test EXE that imports only `ben.dll`, create image sections with `NtCreateSection(SEC_IMAGE)` for any extra DLLs, and pass them through `ProcThreadAttributeBasicProcess` (37) with version and flags set to zero. @nuf_cc reports that a process created this way did not load `ben.dll`, so expect some trial and error. Do this on a throwaway VM. Nobody has published a working harness yet.

## Open questions

- Which component, if any, in 29716 actually creates basic processes? Nothing in the shipped OS has been seen doing it, and Yarden says nothing creates one yet. Chromium's audit work suggests browsers come first.
- Does creating one need a privilege, a signature, or a policy? No check has been published.
- What is the PE `Subsystem` value of `ben.dll`, `bpdll.dll`, and any basic-process EXE?
- @5mukx says the syscall entry picks `KiBasicServiceTable` from per-thread state copied from the process. Is that the same `Flags4` bit `PsConvertToGuiThread` checks? Nobody has published the disassembly.
- Does `NtBpTerminateProcess` accept handles other than self? Does `NtBpMapViewOfSectionEx` let a child map into a process it holds a handle to?
- Do ACG, CFG, and CET apply by default?
- Do ETW Threat Intelligence events fire for `NtBp*` memory operations?
- What does TrustedApp do, and is it tied to OutsideIn's app SIDs and signing bits?
- Chromium renderers look like the first target. Will Microsoft use it for anything else, like local AI model hosts or content parsers?

## What to watch for

- The `NtBp*` export count and `KiBasicServiceLimit` changing between Insider builds.
- Any Microsoft binary that sets `ProcThreadAttributeBasicProcess` or links against `ben.dll`.
- SDK headers adding `PROC_THREAD_ATTRIBUTE_BASIC_PROCESS` or the new subsystem values. OutsideIn's structures showed up in the SDK months before anyone explained them.
- phnt and System Informer picking up the types. System Informer already added an OutsideIn indicator ([Johnny Shaw](https://x.com/jxy__s/status/2129969936227574058)).
- A longer write-up from Yarden Shafir or Winsider, and anything from Microsoft's kernel or security teams.

## Confirmed vs unconfirmed

**Confirmed from published reverse engineering of 29716:** the four subsystem enum values; Microsoft engineers building a "Basic Process API" audit shim and allowlist in Chromium under the "Windows basic sandbox" bug; `ben.dll` and `bpdll.dll` in `System32\BasicProcess`; the 29 `NtBp*` calls and `KiBasicServiceTable` / `KiBasicServiceLimit`; allow-list filtering inside individual wrappers; the GUI block in `PsConvertToGuiThread`; parent-supplied image sections through `ProcThreadAttributeBasicProcess`; no file open, registry, process, section create, or IOCTL syscalls.

**Unconfirmed or speculative:** processes "defaulting" to NtBasic (no evidence, and the discoverer doesn't expect it); a GPO that forces it (vx-underground's guess); signing as the gate between NtBasic and TrustedApp; any link to OutsideIn beyond attribute naming; any use beyond Chromium-style sandboxed children; whether any of this ships; whether `SystemBasicProcessInformation` relates to NtBasic.

## Sources

Primary research (X):

- Yarden Shafir, NtBp* functions in 29716: https://x.com/yarden_shafir/status/2130798786520002752
- Yarden Shafir, link to XenoPanther and bpdll stubs: https://x.com/yarden_shafir/status/2130809822446862349
- Yarden Shafir, NtBasic and TrustedApp subsystem types: https://x.com/yarden_shafir/status/2130815660834070545
- Yarden Shafir, thread 1/12 to 12/12: https://x.com/yarden_shafir/status/2131058933196619967 , https://x.com/yarden_shafir/status/2131059366036115597 , https://x.com/yarden_shafir/status/2131061258069983642 , https://x.com/yarden_shafir/status/2131062498816356576 , https://x.com/yarden_shafir/status/2131063683392651695 , https://x.com/yarden_shafir/status/2131068706474393786 , https://x.com/yarden_shafir/status/2131075128134164524 , https://x.com/yarden_shafir/status/2131085699432722797 , https://x.com/yarden_shafir/status/2131093877138530426 , https://x.com/yarden_shafir/status/2131095909329215853 , https://x.com/yarden_shafir/status/2131096750631088275 , https://x.com/yarden_shafir/status/2131097743687065997
- Yarden Shafir, on defaults: https://x.com/yarden_shafir/status/2131054573087490328 and https://x.com/yarden_shafir/status/2131057692924166508
- Yarden Shafir, credit for the syscall table find: https://x.com/yarden_shafir/status/2131117765818032437
- vx-underground, original post: https://x.com/vxunderground/status/2130901731080847623
- vx-underground, hands-on notes: https://x.com/vxunderground/status/2130926199756964237
- vx-underground, open questions: https://x.com/vxunderground/status/2130928780134772866
- vx-underground, AppContainer comparison: https://x.com/vxunderground/status/2130929612049838082
- vx-underground, "if it defaults": https://x.com/vxunderground/status/2131064193747165363
- vx-underground, OutsideIn remark: https://x.com/vxunderground/status/2131071057234686142
- XenoPanther, build 29704 notes: https://x.com/XenoPanther/status/2118787839207092657
- Alex Ionescu, Basic VBS enclaves: https://x.com/aionescu/status/2131098979027001775
- Yarden Shafir, Basic VBS enclaves reply: https://x.com/yarden_shafir/status/2131100327449604330
- Yarden Shafir, Chrome renderer and attribute replies: https://x.com/yarden_shafir/status/2131138194636976183 , https://x.com/yarden_shafir/status/2131146280873455826 , https://x.com/yarden_shafir/status/2131150465266327633
- @ciphwall, Chromium issue pointer: https://x.com/ciphwall/status/2131134512218181888
- @5mukx, KiBasicServiceTable and dispatch: https://x.com/5mukx/status/2131137856626463125
- @nuf_cc, PsMapSystemDlls and 0xA0023 tests: https://x.com/nuf_cc/status/2131145306351759427 , https://x.com/nuf_cc/status/2131148809426133100
- AzakaSekai, package name: https://x.com/AzakaSekai_/status/2130888668177146188
- Traceix: https://x.com/usetraceix/status/2131092384230363312
- md5sum: https://x.com/pol_md5sum/status/2130857680218824855

Microsoft:

- Build 29716.1001 release notes: https://learn.microsoft.com/en-us/windows-insider/release-notes/experimental-future-platforms/preview-build-29716-1001
- PE format: https://learn.microsoft.com/en-us/windows/win32/debug/pe-format
- Pico Process Overview: https://learn.microsoft.com/en-us/archive/blogs/wsl/pico-process-overview
- Drawbridge: https://www.microsoft.com/en-us/research/project/drawbridge/
- System Call Disable Policy: https://learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-process_mitigation_system_call_disable_policy
- Dynamic Code Policy: https://learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-process_mitigation_dynamic_code_policy
- SetProcessMitigationPolicy: https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-setprocessmitigationpolicy
- UpdateProcThreadAttribute: https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-updateprocthreadattribute
- AppContainer isolation: https://learn.microsoft.com/en-us/windows/win32/secauthz/appcontainer-isolation
- Win32 app isolation: https://learn.microsoft.com/en-us/windows/win32/secauthz/app-isolation-overview
- IUM processes: https://learn.microsoft.com/en-us/windows/win32/procthread/isolated-user-mode--ium--processes
- Credential Guard, how it works: https://learn.microsoft.com/en-us/windows/security/identity-protection/credential-guard/how-it-works
- VBS enclaves: https://learn.microsoft.com/en-us/windows/win32/trusted-execution/vbs-enclaves and https://learn.microsoft.com/en-us/windows/win32/trusted-execution/vbs-enclaves-dev-guide
- Windows Sandbox: https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/
- Smart App Control: https://support.microsoft.com/en-us/topic/what-is-smart-app-control-285ea03d-fa88-4d56-882e-6698afdb7003
- App Control for Business: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/appcontrol
- Administrator protection: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/administrator-protection/
- Windows Resiliency Initiative update: https://blogs.windows.com/windowsexperience/2025/06/26/the-windows-resiliency-initiative-building-resilience-for-a-future-ready-enterprise/
- dumpbin: https://learn.microsoft.com/en-us/cpp/build/reference/dumpbin-reference
- Process Monitor: https://learn.microsoft.com/en-us/sysinternals/downloads/procmon

Chromium (Microsoft-authored basic process work):

- Issue 533049438, "Windows basic sandbox": https://issues.chromium.org/issues/533049438
- Basic Process API audit shim README: https://chromium.googlesource.com/chromium/src/+/main/sandbox/win/tests/basic_process/README.md
- Basic Process API allowlist: https://chromium.googlesource.com/chromium/src/+/main/sandbox/win/tests/basic_process/basic_sandbox.def
- CLs: https://chromium-review.googlesource.com/c/chromium/src/+/8307274 , https://chromium-review.googlesource.com/c/chromium/src/+/8641501 , https://chromium-review.googlesource.com/c/chromium/src/+/8671142 , https://chromium-review.googlesource.com/c/chromium/src/+/8812721

Community and tooling:

- phnt ntpsapi.h: https://github.com/winsiderss/phnt/blob/master/ntpsapi.h
- phnt ntexapi.h: https://github.com/winsiderss/phnt/blob/master/ntexapi.h
- phnt commits: https://github.com/winsiderss/phnt/commit/7c1adb8a7391939dfd684f27a37e31f18d303944 (ProcThreadAttributeTrustedApp, Oct 2022), https://github.com/winsiderss/phnt/commit/2b70847be7f731126fba453568e2cfbf560614bf (24H2 sync, June 2024)
- Yarden Shafir, Outside In Protection: https://windows-internals.com/outside-in-protection-application-security-in-the-ai-era/
- NtDoc, SYSTEM_TRUSTEDAPPS_RUNTIME_INFORMATION: https://ntdoc.m417z.com/system_trustedapps_runtime_information
- windows-sys ProcThreadAttributeTrustedApp: https://docs.rs/windows-sys/latest/windows_sys/Win32/System/Threading/constant.ProcThreadAttributeTrustedApp.html
- Vespalec, OutsideIn: https://vespalec.com/blog/outside-in/
- Johnny Shaw, System Informer anti-tamper column: https://x.com/jxy__s/status/2129969936227574058
- Hell's Gate: https://github.com/am0nsec/HellsGate
- Halo's Gate: https://blog.sektor7.net/#!res/2021/halosgate.md
- SysWhispers2: https://github.com/jthuraisamy/SysWhispers2
- SysWhispers3: https://github.com/klezVirus/SysWhispers3
- Chromium sandbox design: https://chromium.googlesource.com/chromium/src/+/HEAD/docs/design/sandbox.md
- Windows Internals, 7th Edition, Part 1 (Microsoft Press)
- Porter et al., "Rethinking the Library OS from the Top Down," ASPLOS 2011
