export default
`import { render, screen } from '@testing-library/react'{{SEMICOLON}}
import {{NAME}} from '{{IMPORT_PATH}}/{{NAME}}'{{SEMICOLON}}

describe('{{NAME}} component', () => {
  test('should render {{NAME}}', () => {
    render(
      <{{NAME}} />
    ){{SEMICOLON}}

    const headingElement = screen.getByText('Hello'){{SEMICOLON}}
    expect(headingElement).toBeInTheDocument(){{SEMICOLON}}
    expect(headingElement).toHaveTextContent('Hello'){{SEMICOLON}}
  }){{SEMICOLON}}
}){{SEMICOLON}}
`;
