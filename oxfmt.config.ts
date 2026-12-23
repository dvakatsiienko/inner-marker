import { format } from 'oxc-config-polished/format';

export default {
  ...format,
  ignorePatterns:  [ ...format.ignorePatterns, 'public/**' ],
  sortTailwindcss: { stylesheet: './src/theme/tailwind.css' },
};
