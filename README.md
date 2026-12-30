# my-skills

个人定制 Agent Skills 仓库，用于多端同步与跨环境复用。

## Skills 列表

| Skill 名称 | 描述 | 入口路径 |
| :--- | :--- | :--- |
| **orca-bot-creator** | 设计并配置 Orca Bot 及其标准化 5 段式 SOUL.md 的工作流指南。包含需求分析、适配 Skill 检索分级推荐、权限与模型选型及规范模版编写。 | [`orca-bot-creator/SKILL.md`](orca-bot-creator/SKILL.md) |
| **project-audit** | 对现有软件项目进行系统性代码审计、Bug 挖掘和工程优化分析，覆盖业务逻辑、架构、性能、安全、并发与可维护性。默认只读分析，不直接修改项目代码。 | [`project-audit/SKILL.md`](project-audit/SKILL.md) |

---

## 安装与使用

### 方式 1：通过 `npx` 免安装直接运行（推荐）

无需 git clone，在任意项目的终端执行即可直接拉取并安装：

```bash
# 1. 默认安装到当前目录的 ./skills 下
npx github:bkhbing/my-skills orca-bot-creator

# 2. 安装全部 Skills 到特定目录（例如 Orca 技能目录）
npx github:bkhbing/my-skills all --dest ~/.orca/skills

# 3. 查看所有可用 Skills
npx github:bkhbing/my-skills --list
```

### 方式 2：Git Clone 到本地 Skills 目录
```bash
# 进入你所用工具的 skills 目录
git clone https://github.com/bkhbing/my-skills.git
```

### 方式 3：单文件直接拉取
```bash
mkdir -p orca-bot-creator
curl -fsSL https://raw.githubusercontent.com/bkhbing/my-skills/main/orca-bot-creator/SKILL.md -o orca-bot-creator/SKILL.md
```
