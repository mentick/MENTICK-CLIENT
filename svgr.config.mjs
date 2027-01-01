const config = {
    typescript: true,
    jsxRuntime: 'automatic',
    svgProps: { 'aria-hidden': 'true' },
    svgoConfig: {
        plugins: [
            {
                name: 'preset-default',
                params: { overrides: { removeViewBox: false }},
            },
            'prefixIds',
        ],
    },
    template: (variables, { tpl }) => {
        const componentName = `${variables.componentName.replace(/^Svg/, '')}Icon`
        return tpl`
${variables.imports};

export const ${componentName} = (${variables.props}) => (
  ${variables.jsx}
);
`
    },
}

export default config