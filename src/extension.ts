// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from "vscode";

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
  console.log('Congratulations, your extension "memoir" is now active!');

  context.subscriptions.push(
    vscode.commands.registerCommand("memoir.helloWorld", () => {
      vscode.window.showInformationMessage("Hello World from memoir!");
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("memoir.optionTest", () => {
      vscode.window.showInformationMessage("Can you see options?", "yes", "no");
    })
  );
}

export function deactivate() {}
