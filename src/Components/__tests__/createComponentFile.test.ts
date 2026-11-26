import * as vscode from 'vscode';
import { createComponentFile } from '../createComponentFile';
import { writeContentToFile } from '../../utils/writeContentToFile';

jest.mock('../../utils/writeContentToFile', () => ({
  writeContentToFile: jest.fn(),
}));

describe('createComponentFile', () => {
  const uri = {
    fsPath: '/path/to/file',
  } as vscode.Uri;
  const name = 'MyComponent';

  it('should create a Styled Components file', async () => {
    const optionsSelected = {
      style: 'Styled Components',
      testing: 'inside',
    };
    const expectedFileContent = 'import { Container } from \'./MyComponent.styles\';\n'
      + '\n'
      + 'export default function MyComponent() {\n'
      + '  return (\n'
      + '    <Container>\n'
      + '      <h1>Hello</h1>\n'
      + '    </Container>\n'
      + '  );\n'
      + '}\n';

    const expectedFilePath = '/path/to/file/MyComponent/MyComponent.tsx';
    const result = await createComponentFile(uri, name, optionsSelected);

    expect(result).toBe(expectedFilePath);
    expect(writeContentToFile).toHaveBeenCalledWith(expectedFilePath, expectedFileContent);
  });

  it('should create a Tailwind file', async () => {
    const optionsSelected = {
      style: 'Tailwind',
      testing: 'ouside',
    };
    const expectedFileContent = 'export default function MyComponent() {\n'
      + '  return (\n'
      + '    <div className="flex items-center justify-center">\n'
      + '      <h1>Hello</h1>\n'
      + '    </div>\n'
      + '  );\n'
      + '}\n';

    const expectedFilePath = '/path/to/file/MyComponent/MyComponent.tsx';
    const result = await createComponentFile(uri, name, optionsSelected);

    expect(result).toBe(expectedFilePath);
    expect(writeContentToFile).toHaveBeenCalledWith(expectedFilePath, expectedFileContent);
  });

  it('should create an SCSS file with an arrow function', async () => {
    const optionsSelected = {
      style: 'SCSS',
      testing: 'ouside',
      function: 'Arrow function',
    };
    const expectedFileContent = 'import \'./MyComponent.module.scss\';\n'
      + '\n'
      + 'const MyComponent = () => {\n'
      + '  return (\n'
      + '    <div>\n'
      + '      <h1>Hello</h1>\n'
      + '    </div>\n'
      + '  );\n'
      + '}\n'
      + '\n'
      + 'export default MyComponent;\n';

    const expectedFilePath = '/path/to/file/MyComponent/MyComponent.tsx';
    const result = await createComponentFile(uri, name, optionsSelected);

    expect(result).toBe(expectedFilePath);
    expect(writeContentToFile).toHaveBeenCalledWith(expectedFilePath, expectedFileContent);
  });

  it('should create a Sass file', async () => {
    const optionsSelected = {
      style: 'Sass (Indented Syntax)',
      testing: 'ouside',
    };
    const expectedFileContent = 'import \'./MyComponent.sass\';\n'
      + '\n'
      + 'export default function MyComponent() {\n'
      + '  return (\n'
      + '    <div>\n'
      + '      <h1>Hello</h1>\n'
      + '    </div>\n'
      + '  );\n'
      + '}\n';

    const expectedFilePath = '/path/to/file/MyComponent/MyComponent.tsx';
    const result = await createComponentFile(uri, name, optionsSelected);

    expect(result).toBe(expectedFilePath);
    expect(writeContentToFile).toHaveBeenCalledWith(expectedFilePath, expectedFileContent);
  });

  it('should create a CSS file without semicolons', async () => {
    const optionsSelected = {
      style: 'CSS',
      testing: 'ouside',
      withSemicolon: 'No',
    };
    const expectedFileContent = 'import \'./MyComponent.css\'\n'
      + '\n'
      + 'export default function MyComponent() {\n'
      + '  return (\n'
      + '    <div className="main">\n'
      + '      <h1>Hello</h1>\n'
      + '    </div>\n'
      + '  )\n'
      + '}\n';

    const expectedFilePath = '/path/to/file/MyComponent/MyComponent.tsx';
    const result = await createComponentFile(uri, name, optionsSelected);

    expect(result).toBe(expectedFilePath);
    expect(writeContentToFile).toHaveBeenCalledWith(expectedFilePath, expectedFileContent);
  });
});
