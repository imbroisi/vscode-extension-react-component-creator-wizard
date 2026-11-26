import * as vscode from 'vscode';
import { replaceTags } from '../utils/replaceTags';
import { writeContentToFile } from '../utils/writeContentToFile';
import modelStorybook from '../models/model.storybook';
import { OptionsSelected } from '../extension';

export const createStorybookFile = async (uri: vscode.Uri, name: string, optionsSelected: OptionsSelected) => {
  if (optionsSelected.storybook === 'No') {
    return;
  }

  const fileContent = replaceTags({
    optionsSelected,
    component: modelStorybook,
    name,
  });
  
  const filePath = `${uri.fsPath}/${name}/${name}.stories.tsx`;
  await writeContentToFile(filePath, fileContent);
};
