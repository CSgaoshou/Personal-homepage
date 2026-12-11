---
title: Unity 2D 动作闯关游戏原型
published: 2026-05-15
pinned: true
description: 基于 Unity 2022 LTS 与 C# 独立搭建的 2D 横版动作闯关原型，覆盖角色移动/攻击判定、Animator 状态机、Rigidbody2D 物理碰撞、受击反馈、敌人交互及 HUD UI。
tags: [Unity 2022 LTS, C#, 游戏开发, 2D 动作]
category: 项目文档
draft: false
---

## 项目概述

从中学时期萌生制作一款属于自己的游戏开始，在大学期间基于 **Unity 2022 LTS** 与 **C#** 独立搭建并持续迭代了这套 **2D 横版动作闯关游戏原型**，通过 GitHub 规范管理工程目录与版本提交。

::github{repo="CSgaoshou/Unity-2022-Beginner-Practice"}

## 技术栈

- **游戏引擎与语言**：Unity 2022 (LTS) · C#
- **核心系统**：Animator 状态机 · Rigidbody2D · Collider2D · Unity UI (HUD)
- **版本管理**：Git / GitHub

## 核心实现模块

### 1. 角色控制与战斗状态机

- 基于 `Animator` 状态机组织待机、奔跑、跳跃、多段攻击、受击与死亡状态切换，保证动画过渡与输入响应同步。
- 结合 `Rigidbody2D` 与 `Collider2D` 实现稳定的地面检测、跳跃手感调优以及攻击判定盒（Hitbox）触发检测。

### 2. 敌人交互与受击反馈

- 实现基础敌人巡逻/索敌与受击状态响应，配合击退力、硬直/闪烁等反馈增强横版动作打击感。
- 搭建简洁的 **HUD UI** 显示玩家生命值与实时状态，完成基本关卡战斗循环。
