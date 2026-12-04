import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';

import {
  IConsoleTracker
} from '@jupyterlab/console';


const plugin: JupyterFrontEndPlugin<void> = {
  id: 'download-repl',
  autoStart: true,

  requires: [
    IConsoleTracker
  ],

  activate: (
    app: JupyterFrontEnd,
    consoleTracker: IConsoleTracker
  ) => {

    const command = 'download-repl:download';

    app.commands.addCommand(command, {

      label: 'Download Python Code',

      execute: () => {
        const panel = consoleTracker.currentWidget;

        if (!panel) {
            return;
        }

        const code = Array.from(panel.console.cells)
            .map(cell => cell.model.sharedModel.getSource())
            .join('\n\n');

        const blob = new Blob(
            [code],
            { type: 'text/x-python' }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = 'my_code.py';

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
      }

    });
  }
};


export default plugin;