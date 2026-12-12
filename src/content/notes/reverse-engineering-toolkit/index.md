---
date: '2026-12-11'
authors:
  - misd1rected
draft: false
title: Reverse Engineering Toolkit
description: >-
  Tools and references for reverse engineering native binaries and .NET
  assemblies.
---

## Static Analysis

- [IDA Pro](https://hex-rays.com/) — Disassembly, pseudocode generation, cross references and function analysis. Hex-Rays is particularly useful when working with larger native binaries.
- [Ghidra](https://github.com/NationalSecurityAgency/ghidra) — Free alternative to IDA with a decompiler and scripting support.
- [Binary Ninja](https://binary.ninja/) — Particularly useful for analyzing control flow and working with intermediate representations through its API.
- [Cutter](https://cutter.re/) — Free graphical frontend for Rizin.

## Executable Inspection

- [Detect It Easy (DIE)](https://github.com/horsicq/Detect-It-Easy) — Identifies file formats, compilers, packers and protectors. Useful for getting an idea of what a binary contains before opening it in a disassembler.
- [PE-bear](https://github.com/hasherezade/pe-bear) — Inspect PE headers, sections, imports, exports and data directories.
- [CFF Explorer](https://ntcore.com/) — Another PE editor, part of the Explorer Suite.
- [Dependencies](https://github.com/lucasg/Dependencies) — Modern replacement for Dependency Walker.
- [FLOSS](https://github.com/mandiant/flare-floss) — Extracts strings that conventional string extraction utilities may miss.

## Debuggers

- [x64dbg](https://x64dbg.com/) — Native Windows debugger with register inspection, memory views and plugin support.
- [WinDbg](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/) — Useful for driver research, kernel debugging, symbol analysis and crash dumps.
- [GDB](https://www.sourceware.org/gdb/) — Primarily for debugging native binaries on Linux.
- [LLDB](https://lldb.llvm.org/) — LLVM based debugger.

## .NET

Native disassemblers generally aren't the first choice for managed assemblies. These tools work directly with .NET metadata and intermediate language.

- [dnSpyEx](https://github.com/dnSpyEx/dnSpy) — Maintained fork of dnSpy with assembly editing, debugging and decompilation.
- [ILSpy](https://github.com/icsharpcode/ILSpy) — Lightweight assembly browsing and C# decompilation.
- [dotPeek](https://www.jetbrains.com/decompiler/) — JetBrains' .NET decompiler.

## Hex Editors

- [HxD](https://mh-nexus.de/en/hxd/) — Simple hex editor for inspecting raw bytes and comparing binary files.
- [ImHex](https://github.com/WerWolv/ImHex) — More extensive binary inspection capabilities. Its pattern language is especially useful when dealing with undocumented file structures.

## Windows Internals

- [System Informer](https://github.com/winsiderss/systeminformer) — Formerly Process Hacker. Provides detailed information about processes, threads, handles and loaded modules.
- [Process Monitor](https://learn.microsoft.com/en-us/sysinternals/downloads/procmon) — Monitor filesystem, registry and process activity.
- [Process Explorer](https://learn.microsoft.com/en-us/sysinternals/downloads/process-explorer) — Inspect process hierarchies, handles and loaded DLLs.
- [WinObj](https://learn.microsoft.com/en-us/sysinternals/downloads/winobj) — Browse the Windows Object Manager namespace.

## Network Analysis

- [Wireshark](https://www.wireshark.org/) — Packet capture and protocol inspection.
- [Fiddler](https://www.telerik.com/fiddler) — HTTP traffic inspection.
- [mitmproxy](https://mitmproxy.org/) — Programmable HTTP proxy with Python scripting support.

## References

- [Microsoft PE Format](https://learn.microsoft.com/en-us/windows/win32/debug/pe-format)
- [Windows Driver Documentation](https://learn.microsoft.com/en-us/windows-hardware/drivers/)
- [Windows Sysinternals](https://learn.microsoft.com/en-us/sysinternals/)
- [Intel Architecture Manuals](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html)
- [OSDev Wiki](https://wiki.osdev.org/)
- [Compiler Explorer](https://godbolt.org/)