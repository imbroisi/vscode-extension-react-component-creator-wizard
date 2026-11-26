import { replaceTags } from '../replaceTags';

describe('replaceTags', () => {
  it('should replace tags correctly', () => {
    const funcProps = {
      optionsSelected: {
        testing: 'inside',
        withSemicolon: 'Yes',
        function: 'Arrow function',
      },
      component: 'Hello {{FUNCTION_TYPE}}',
      name: 'World',
    };

    const expectedOutput = 'Hello const World = () => {';
    const result = replaceTags(funcProps);

    expect(result).toBe(expectedOutput);
  });

  it('should replace tags correctly when testing is outside', () => {
    const funcProps = {
      optionsSelected: {
        testing: 'outside',
        withSemicolon: 'Yes',
        function: 'Arrow function',
      },
      component: 'Hello {{FUNCTION_TYPE}}',
      name: 'World',
    };

    const expectedOutput = 'Hello const World = () => {';
    const result = replaceTags(funcProps);

    expect(result).toBe(expectedOutput);
  });

  it('should keep TypeScript blocks', () => {
    const funcProps = {
      optionsSelected: {
        testing: 'inside',
        withSemicolon: 'Yes',
        function: 'Function',
      },
      component: '{{TS}}import { StoryObj } from \'@storybook/react\';\n{{/TS}}import {{NAME}}',
      name: 'World',
    };

    const expectedOutput = 'import { StoryObj } from \'@storybook/react\';\nimport World';
    const result = replaceTags(funcProps);

    expect(result).toBe(expectedOutput);
  });

  it('should replace tags correctly when withSemicolon is No', () => {
    const funcProps = {
      optionsSelected: {
        testing: 'inside',
        withSemicolon: 'No',
        function: 'Arrow function',
      },
      component: 'Hello {{FUNCTION_TYPE}}',
      name: 'World',
    };

    const expectedOutput = 'Hello const World = () => {';
    const result = replaceTags(funcProps);

    expect(result).toBe(expectedOutput);
  });

  it('should replace tags correctly when function is Function', () => {
    const funcProps = {
      optionsSelected: {
        testing: 'inside',
        withSemicolon: 'Yes',
        function: 'Function',
      },
      component: 'Hello {{FUNCTION_TYPE}}',
      name: 'World',
    };

    const expectedOutput = 'Hello export default function World() {';
    const result = replaceTags(funcProps);

    expect(result).toBe(expectedOutput);
  });
});
