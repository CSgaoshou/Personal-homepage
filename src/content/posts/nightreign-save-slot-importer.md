---
title: Nightreign Save Slot Importer（游戏存档槽位导入工具）
published: 2026-06-08
pinned: true
description: 基于《艾尔登法环：黑夜君临》社区编辑器重构的轻量级独立桌面工具，使用 Python Tkinter 与 cryptography 实现 PC 与解密 PS4 存档的跨平台角色槽位精准迁移与防坏档机制。
tags: [Python, Tkinter, cryptography, 二进制解析, 开源项目]
category: 开源项目
draft: false
---

## 项目概述

**Nightreign Save Slot Importer** 是基于《艾尔登法环：黑夜君临》（Elden Ring: Nightreign）社区编辑器重构的轻量级独立桌面工具，专注于跨平台角色存档槽位的安全解析与精准导入。

::github{repo="CSgaoshou/nightreign-save-slot-importer"}

## 技术栈

- **开发语言与界面**：Python · Tkinter（双栏简洁桌面界面）
- **加密与文件解析**：`cryptography` · 二进制结构体/槽位解析

## 核心功能与工程细节

### 1. 跨平台二进制存档解析重构

- 面向 PC（`.sl2` / `.co2`）与已解密 PS4（`.dat`）存档文件格式进行二进制结构解析。
- 重构臃肿编辑逻辑为专注槽位导入的独立桌面工具，通过双栏直观界面实现源槽位与目标槽位的精准对应迁移。

### 2. 加解密校验与 Steam ID 修补

- 集成 `cryptography` 完成存档加密区块的解密读取、校验和计算与重加密写回。
- 在向 PC 存档导入角色槽位时，自动修补目标存档所需的 **Steam ID** 并保留标准目标文件命名规范（如 `NR0000.sl2`），避免读档校验失败。

### 3. 防坏档与社区维护

- 设计**外置自动备份**与**临时文件隔离写入**机制，确保异常中断或源存档不合法时不会损坏玩家原有存档。
- 同步参与上游开源协作与 Nexus Mods 中文化文档维护。
