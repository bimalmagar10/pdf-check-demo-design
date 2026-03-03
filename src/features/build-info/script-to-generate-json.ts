import dayjs from 'dayjs';
import childProcess from 'node:child_process';
import fs from 'node:fs';

const execGit = (command: string) => {
  try {
    return childProcess
      // eslint-disable-next-line sonarjs/no-os-command-from-path
      .execSync(command, { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
  } catch {
    return null;
  }
};

const getContent = () => {
  const commitHashShort = execGit('git rev-parse --short HEAD');
  const commitHash = execGit('git rev-parse HEAD');

  return {
    display: commitHashShort ?? dayjs().format('YYYY-MM-DD'),
    version: `${commitHashShort ?? 'No commit'} - ${dayjs().format()}`,
    commit: commitHash ?? 'No commit',
    date: dayjs().format(),
  };
};

const generatedPath = './src/features/build-info/build-info.gen.json';

const generateAppBuild = () => {
  try {
    fs.writeFileSync(generatedPath, JSON.stringify(getContent(), null, 2));
    console.log(`[ok] Build info file generated (${generatedPath})`);
  } catch (error) {
    console.error(error);
    throw new Error(`[error] Failed to generate build info file (${generatedPath})`);
  }
};

generateAppBuild();
