---
title: 苍穹外卖餐饮管理与点餐后端系统
published: 2026-08-20
pinned: true
description: 基于 Spring Boot + MyBatis + MySQL + Redis 搭建的前后端分离餐饮管理与点餐后端服务，涵盖自定义注解与 AOP 自动填充、ThreadLocal 上下文、缓存一致性及 WebSocket 实时订单推送。
tags: [Spring Boot, MyBatis, MySQL, Redis, WebSocket, Java]
category: 项目文档
draft: false
---

## 项目概述

**苍穹外卖餐饮管理与点餐后端系统**（个人独立开发）是一套面向管理端与点餐端的前后端分离后端服务，完整覆盖员工管理、分类与菜品/套餐维护、购物车、下单支付、订单状态流转及实时接单提醒等业务闭环。

## 技术栈

- **核心框架**：Java · Spring Boot · Spring MVC · Spring AOP · Spring Task
- **持久层与缓存**：MyBatis · MySQL · Redis
- **鉴权与通信**：JWT · ThreadLocal · WebSocket
- **部署与调试**：Nginx 反向代理 · Swagger / Knife4j · Postman

## 核心设计与实现

### 1. 分层架构与通用能力沉淀

- 基于 `Spring Boot + MyBatis + MySQL` 规范划分 Controller / Service / Mapper 分层结构，实现员工、菜品/套餐、购物车与订单流转等核心模块。
- 设计**自定义注解 + Spring AOP** 切面，在插入与更新操作时自动填充创建时间、更新时间、创建人、更新人等公共字段，消除重复样板代码。
- 结合拦截器与 **`ThreadLocal`** 管理当前登录用户上下文，并配置全局异常处理器统一封装业务与参数异常响应。

### 2. Redis 缓存与一致性保障

- 针对高频访问的菜品分类与菜品列表引入 **Redis** 缓存，显著降低 MySQL 重复查询压力。
- 在新增、修改、起售/停售及删除菜品等写操作节点同步清理对应缓存 Key，保障数据库与缓存的数据一致性。

### 3. 定时任务与 WebSocket 实时推送

- 使用 **Spring Task** 定时扫描待支付超时订单及派送中未完成订单并自动流转状态。
- 结合 **WebSocket** 建立管理端长连接，实现用户下单“来单提醒”与“客户催单”实时消息推送。
- 配合 **JWT 鉴权**、**Nginx** 反向代理以及 **Swagger / Postman** 完成全链路接口联调与边界验证。
