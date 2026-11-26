import modelInterface from '../models/model.interface';
import modelArrowFuctionDefinition from '../models/model.function_type_arrow_definition';
import modelArrowFuctionExport from '../models/model.function_type_arrow_export';
import modelFunction from '../models/model.function_type_function';

interface ReplaceTags {
  optionsSelected: {[key: string]: string},
  component?: string,
  name: string
}

const keepTypeScript = (componentOriginal: string) => componentOriginal
  .replace(/\{\{TS}}/g, '')
  .replace(/\{\{\/TS}}/g, '');

export const replaceTags = (funcProps: ReplaceTags) => {
  const {
    optionsSelected,
    component: componentOriginal,
    name,
  } = funcProps;

  if (!componentOriginal) {
    return '// component not found';
  }

  const component = keepTypeScript(componentOriginal);
  const testParentPath = optionsSelected.testing.indexOf('inside') === -1 ? '.' : '..';
  const withSemicolon = optionsSelected.withSemicolon !== 'No';
  const isArrowFunction = optionsSelected.function === 'Arrow function';
  const functionType = isArrowFunction ? modelArrowFuctionDefinition : modelFunction;
  const functionTypeExport = isArrowFunction ? modelArrowFuctionExport : '';
  const props = '';

  return component
    .replace(/{{FUNCTION_TYPE}}/g, functionType)
    .replace(/{{FUNCTION_TYPE_EXPORT}}/g, functionTypeExport)
    .replace(/{{INTERFACE}}/g, modelInterface)
    .replace(/{{PROPS}}/g, props)
    .replace(/{{NAME}}/g, name)
    .replace(/{{SEMICOLON}}/g, withSemicolon ? ';' : '')
    .replace(/{{IMPORT_PATH}}/g, testParentPath);
};
