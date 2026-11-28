#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const rootDir = path.resolve(__dirname, '..');

// 扫描所有包含 SKILL.md 的目录
function discoverSkills() {
  const entries = fs.readdirSync(rootDir, { withFileTypes: true });
  const skills = [];
  for (const entry of entries) {
    if (entry.isDirectory() && !['bin', '.git', 'node_modules'].includes(entry.name)) {
      const skillFile = path.join(rootDir, entry.name, 'SKILL.md');
      if (fs.existsSync(skillFile)) {
        skills.push(entry.name);
      }
    }
  }
  return skills;
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    const children = fs.readdirSync(src);
    for (const child of children) {
      copyRecursive(path.join(src, child), path.join(dest, child));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

function resolveDestPath(inputPath) {
  if (!inputPath) {
    // 默认安装在当前工作目录的 skills 文件夹下
    return path.resolve(process.cwd(), 'skills');
  }
  if (inputPath.startsWith('~')) {
    return path.resolve(os.homedir(), inputPath.slice(2));
  }
  return path.resolve(process.cwd(), inputPath);
}

function main() {
  const args = process.argv.slice(2);
  const availableSkills = discoverSkills();

  let targetSkill = null;
  let destDir = null;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--help' || arg === '-h') {
      console.log(`
使用说明:
  npx github:bkhbing/my-skills [skill名|all] [选项]

选项:
  --dest, -d <目录>   安装目标路径（默认为当前目录下的 ./skills）
  --list, -l          查看所有可用的 Skill
  --help, -h          显示帮助信息

常见用法示例:
  npx github:bkhbing/my-skills orca-bot-creator
  npx github:bkhbing/my-skills all --dest ~/.orca/skills
  npx github:bkhbing/my-skills orca-bot-creator --dest .
`);
      process.exit(0);
    } else if (arg === '--list' || arg === '-l') {
      console.log('可用的 Skills:');
      availableSkills.forEach((s) => console.log(`  - ${s}`));
      process.exit(0);
    } else if (arg === '--dest' || arg === '-d') {
      destDir = args[++i];
    } else if (!arg.startsWith('-') && !targetSkill) {
      targetSkill = arg;
    }
  }

  const finalDest = resolveDestPath(destDir);
  const skillsToInstall = [];

  if (!targetSkill || targetSkill === 'all') {
    skillsToInstall.push(...availableSkills);
  } else if (availableSkills.includes(targetSkill)) {
    skillsToInstall.push(targetSkill);
  } else {
    console.error(`❌ 未找到技能: "${targetSkill}"`);
    console.error(`当前可用技能: ${availableSkills.join(', ')}`);
    process.exit(1);
  }

  console.log(`🚀 准备安装 ${skillsToInstall.length} 个 Skill 到: ${finalDest}\n`);

  for (const skill of skillsToInstall) {
    const srcPath = path.join(rootDir, skill);
    const targetPath = path.join(finalDest, skill);
    copyRecursive(srcPath, targetPath);
    console.log(`  ✓ 已安装: ${skill} -> ${targetPath}`);
  }

  console.log('\n✨ 安装完成！您现在可以在相应 Agent/环境中使用该 Skill。');
}

main();
