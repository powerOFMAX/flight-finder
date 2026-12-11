import nextConfig from 'eslint-config-next'

const config = [
  ...nextConfig,
  {
    rules: {
      'import/extensions': 'off',
      'object-curly-newline': 'off',
      'import/prefer-default-export': 'off',
      semi: ['error', 'never'],
      'react/jsx-filename-extension': 'off',
      'jsx-quotes': ['error', 'prefer-single'],
      'react/require-default-props': 'off',
      'comma-dangle': ['error', 'never'],
      'import/no-extraneous-dependencies': 'off',
      'react/forbid-prop-types': 'off',
      'max-len': 'off',
      'no-case-declarations': 'off',
      eqeqeq: 'off',
      'no-param-reassign': 'off'
    }
  }
]

export default config
