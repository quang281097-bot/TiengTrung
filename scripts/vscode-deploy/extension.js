const vscode = require('vscode');
const fs = require('node:fs');
const path = require('node:path');

const script = 'scripts/deploy.mjs';
const label = 'DoDo • Build → Push → Vercel Production';
const setContext = (key, value) => vscode.commands.executeCommand('setContext', key, value);

function isProject(folder) {
  if (folder?.uri.scheme !== 'file') return false;
  const root = folder.uri.fsPath;
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    return pkg.name === 'chinese-learning-learner' && fs.existsSync(path.join(root, script));
  } catch {
    return false;
  }
}

exports.activate = function (context) {
  const { workspace, window, tasks } = vscode;
  const refresh = () => setContext('dodo.project', workspace.workspaceFolders?.some(isProject) ?? false);
  const busy = value => setContext('dodo.deploying', value);
  const taskType = 'dodo-deploy';
  refresh();
  busy(tasks.taskExecutions.some(e => e.task.definition.type === taskType));

  context.subscriptions.push(
    workspace.onDidChangeWorkspaceFolders(refresh),
    tasks.onDidEndTask(event => {
      if (event.execution.task.definition.type === taskType) busy(false);
    }),
    tasks.onDidEndTaskProcess(event => {
      if (event.execution.task.definition.type !== taskType) return;
      if (event.exitCode === 0) {
        window.showInformationMessage('DoDo đã triển khai thành công lên Vercel Production.');
      } else {
        window.showErrorMessage('Đã dừng triển khai DoDo. Xem chi tiết trong Terminal.');
      }
    }),
    vscode.commands.registerCommand('dodo.deployProduction', async resource => {
      const uri = resource ?? window.activeTextEditor?.document.uri;
      const folder = uri ? workspace.getWorkspaceFolder(uri) : workspace.workspaceFolders?.find(isProject);
      if (!workspace.isTrusted || !isProject(folder)) {
        return window.showErrorMessage('Hãy chọn file hoặc thư mục trong dự án DoDo.');
      }
      await busy(true);
      try {
        for (const doc of workspace.textDocuments) {
          if (!doc.isDirty || doc.isUntitled || workspace.getWorkspaceFolder(doc.uri)?.uri.fsPath !== folder.uri.fsPath) continue;
          if (!await doc.save()) throw new Error('Không lưu được ' + doc.fileName);
        }
        const execution = new vscode.ProcessExecution('node', [script], { cwd: folder.uri.fsPath });
        const task = new vscode.Task({ type: taskType }, folder, label, 'DoDo', execution);
        task.presentationOptions = {
          reveal: vscode.TaskRevealKind.Always,
          panel: vscode.TaskPanelKind.Dedicated,
          clear: true
        };
        await tasks.executeTask(task);
      } catch (error) {
        await busy(false);
        window.showErrorMessage('DoDo không thể bắt đầu triển khai. ' + error.message);
      }
    })
  );
};
