import { defineBlock } from '@frontify/guideline-blocks-settings';

import { ExampleBlock } from './Block';
import { settings } from './settings';

export default defineBlock({
    block: ExampleBlock,
    settings,
});
