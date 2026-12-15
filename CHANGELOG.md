# Changelog

## [0.10.0](https://github.com/terridb/chorequest-frontend/compare/v0.9.0...v0.10.0) (2026-12-15)


### Features

* added household editing for admins ([034393c](https://github.com/terridb/chorequest-frontend/commit/034393c643dbede318f4cddff46860f8a9fa14ed))


### Bug Fixes

* **deps:** bump the production group with 3 updates ([#56](https://github.com/terridb/chorequest-frontend/issues/56)) ([d72ff70](https://github.com/terridb/chorequest-frontend/commit/d72ff70befb64c5b548b4d807072d9209eb5e2bb))

## [0.9.0](https://github.com/terridb/chorequest-frontend/compare/v0.8.2...v0.9.0) (2026-12-12)


### Features

* added goal editing for admins and only admins can set a new goal ([11c5539](https://github.com/terridb/chorequest-frontend/commit/11c553983391cf72b0e190c1400c8cc4ccee4949))
* added goal editing for admins and only admins can set a new goal ([7e6f489](https://github.com/terridb/chorequest-frontend/commit/7e6f4897094c344064096de5d305805ae67191ea))
* only admins can add, edit and delete quests ([33cb2e5](https://github.com/terridb/chorequest-frontend/commit/33cb2e5da6095ce745f1f7a21ce9a48ca6aa46f9))
* only admins can add, edit and delete quests ([37b1805](https://github.com/terridb/chorequest-frontend/commit/37b18053211a22fda6a71dd9d3bdff9738ccc4cb))


### Bug Fixes

* show a message with a retry button when the account can't be loaded after login instead of returning to the welcome page ([3ff271d](https://github.com/terridb/chorequest-frontend/commit/3ff271d837ef69af7c8d2a3ec51db5dac848d3a9))
* show a message with a retry button when the account can't be loaded after login instead of returning to the welcome page ([addd11c](https://github.com/terridb/chorequest-frontend/commit/addd11c3a413839ab6187a150615fb6c4670da08))

## [0.8.2](https://github.com/terridb/chorequest-frontend/compare/v0.8.1...v0.8.2) (2026-12-08)


### Bug Fixes

* **deps:** bump the production group across 1 directory with 4 updates ([09a6bb5](https://github.com/terridb/chorequest-frontend/commit/09a6bb5c1d75f6bb3b84cef6712e7c02af282c95))
* **deps:** bump the production group across 1 directory with 4 updates ([85bdc72](https://github.com/terridb/chorequest-frontend/commit/85bdc72621361f02deddb3d3a2a9578d3e3f2b8e))
* updated minimatch and typescript-eslint to pass the npm audit ([436efcd](https://github.com/terridb/chorequest-frontend/commit/436efcdf47841e126b7e2bc8bbddbf6c075f4e5b))
* updated minimatch and typescript-eslint to pass the npm audit ([4c17780](https://github.com/terridb/chorequest-frontend/commit/4c17780de999da46829047eaaa56238a9b3aea54))

## [0.8.1](https://github.com/terridb/chorequest-frontend/compare/v0.8.0...v0.8.1) (2026-11-26)


### Bug Fixes

* **deps:** bump minimatch and typescript-eslint ([98096c8](https://github.com/terridb/chorequest-frontend/commit/98096c86f8d46e265ecb2a3e84af15e3f5444fbf))
* **deps:** bump minimatch and typescript-eslint ([47ba94c](https://github.com/terridb/chorequest-frontend/commit/47ba94c96e09f413d454191372fa49c3da558a95))
* **deps:** bump the production group across 1 directory with 4 updates ([cf92d3b](https://github.com/terridb/chorequest-frontend/commit/cf92d3b4aeae31d64540b1c1437ece16c3e66526))
* **deps:** bump the production group across 1 directory with 4 updates ([4bd4de6](https://github.com/terridb/chorequest-frontend/commit/4bd4de6fca3e8c1b96071218b0f57aaabfa914fd))

## [0.8.0](https://github.com/terridb/chorequest-frontend/compare/v0.7.1...v0.8.0) (2026-11-14)


### Features

* added a delete option to the quest edit form ([2d16df6](https://github.com/terridb/chorequest-frontend/commit/2d16df6dcb173998f29259f0ac2ba3cd83809eff))
* added a skip button that keeps the same member on the next occurrence and moved delete into the edit form ([b2104d7](https://github.com/terridb/chorequest-frontend/commit/b2104d70bbd35b627bf843220eaf45469c28ac1b))


### Bug Fixes

* task history now uses the history endpoint and shows skipped assignments ([403f6cd](https://github.com/terridb/chorequest-frontend/commit/403f6cddea3ff12d2b6a249775f89596ac9d6bee))
* updated follow-redirects and eslint to pass the npm audit ([a7a8a87](https://github.com/terridb/chorequest-frontend/commit/a7a8a87be0c776a216b8731b68afa16e4509946b))

## [0.7.1](https://github.com/terridb/chorequest-frontend/compare/v0.7.0...v0.7.1) (2026-11-09)


### Bug Fixes

* **deps:** update dependencies ([3c205c2](https://github.com/terridb/chorequest-frontend/commit/3c205c2d18d6dcc0b98b32aa6c60395c99ff470b))

## [0.7.0](https://github.com/terridb/chorequest-frontend/compare/v0.6.0...v0.7.0) (2026-10-24)


### Features

* added a profile section to settings with an edit profile sheet for changing your name and photo ([71a8b21](https://github.com/terridb/chorequest-frontend/commit/71a8b21edc99b1002dfe668e718e2fe9d59f8738))
* added profile pictures to the quest cards and show You on your own quests ([de62f0b](https://github.com/terridb/chorequest-frontend/commit/de62f0bdc9ded394fcd0f9009d3d2edcc95f1d93))


### Bug Fixes

* **deps:** updated zod to fix a high severity advisory ([a00108e](https://github.com/terridb/chorequest-frontend/commit/a00108e78030b14ff1c0155b6cd658a335a21a2d))
* members with the same role kept switching places in settings ([599d366](https://github.com/terridb/chorequest-frontend/commit/599d366c3816afbb9e6caf7235d0bca2620a5b55))
* restored quest takeover on the quest board that got lost in the merge and moved the task history hook into the tasks folder ([37e40af](https://github.com/terridb/chorequest-frontend/commit/37e40af07560f63da5b3c303067291d754d907da))

## [0.6.0](https://github.com/terridb/chorequest-frontend/compare/v0.5.0...v0.6.0) (2026-10-22)


### Features

* added a history section to quest details showing who completed … ([fc69b45](https://github.com/terridb/chorequest-frontend/commit/fc69b45f0fc7597a86bc656f9002c16192764f2c))
* added a history section to quest details showing who completed the quest and when ([0c483f6](https://github.com/terridb/chorequest-frontend/commit/0c483f6a30a7c76de2f4b2ff0b9721285315ec1d))


### Bug Fixes

* **deps:** updated follow-redirects to fix a high severity advisory ([106bbb3](https://github.com/terridb/chorequest-frontend/commit/106bbb3d502402ab59ce02c9ac5be66e05c6ef55))

## [0.5.0](https://github.com/terridb/chorequest-frontend/compare/v0.4.2...v0.5.0) (2026-10-18)


### Features

* added functionality to easily takeover someone else's quest ([2f12d41](https://github.com/terridb/chorequest-frontend/commit/2f12d41b7a69be949de5c9cc6b34db9d4b33d8bd))


### Bug Fixes

* fixed TypeScript error in Welcome.tsx ([3b82138](https://github.com/terridb/chorequest-frontend/commit/3b821384c83419de44fc61e6b7a5e22e03d972a3))

## [0.4.2](https://github.com/terridb/chorequest-frontend/compare/v0.4.1...v0.4.2) (2026-10-15)

### Bug Fixes

* removed completed quests from the board right away instead of waiting for every refetch
  ([ec009bd](https://github.com/terridb/chorequest-frontend/commit/ec009bd55fc5224c1c93361b40f2c864c364aa92))

## [0.4.1](https://github.com/terridb/chorequest-frontend/compare/v0.4.0...v0.4.1) (2026-10-12)

### Bug Fixes

* showed as needed quests without a due date in an anytime section instead of crashing
  ([b1170bd](https://github.com/terridb/chorequest-frontend/commit/b1170bd967990519d14b77794b8b840f30e3142e))
* showed as needed quests without a due date in an anytime section…
  ([4178992](https://github.com/terridb/chorequest-frontend/commit/417899273387e68883995392e57c1f944fa142ab))

## [0.4.0](https://github.com/terridb/chorequest-frontend/compare/v0.3.0...v0.4.0) (2026-10-12)

### Features

* added privacy page with links on welcome and settings
  ([c88120a](https://github.com/terridb/chorequest-frontend/commit/c88120a7d4a69c58fecc7c45a684093254c56236))

### Bug Fixes

* only center quest board content when there are no quests
  ([2b18bd5](https://github.com/terridb/chorequest-frontend/commit/2b18bd5db06e6b7c4dd169c78aa398435abfbd64))

## [0.3.0](https://github.com/terridb/chorequest-frontend/compare/chorequest-frontend-v0.2.0...chorequest-frontend-v0.3.0) (2026-10-12)

### Features

* added deleting your account and confirmations before deleting data
  ([93e8819](https://github.com/terridb/chorequest-frontend/commit/93e8819b58c0b100b5cc5fd51e53296ead4aee14))
* added deleting your account and confirmations before deleting data
  ([b6a0c10](https://github.com/terridb/chorequest-frontend/commit/b6a0c10dc6fd04e629b4a924b675ee5238c8bc36))

## [0.2.0](https://github.com/terridb/chorequest-frontend/compare/chorequest-frontend-v0.1.0...chorequest-frontend-v0.2.0) (2026-10-12)

### Features

* added add goal form with point presets and custom points
  ([0e1ac31](https://github.com/terridb/chorequest-frontend/commit/0e1ac3178f5b19ea7cabe3833f7c23cb48411762))
* added add quest modal and wired up goal creation button
  ([0e3955f](https://github.com/terridb/chorequest-frontend/commit/0e3955f96b8ad467facb84066baddcfca66d1028))
* added app version
  ([81cbd49](https://github.com/terridb/chorequest-frontend/commit/81cbd4949f3b13e9023edf0ee63ef2d0001c4d28))
* added axios and tanstack query
  ([be852ff](https://github.com/terridb/chorequest-frontend/commit/be852ff38f801bf44c09effe6757552a3b0b8a7f))
* added ChoreQuest favicon and page title
  ([fcd2076](https://github.com/terridb/chorequest-frontend/commit/fcd2076ac6b60a84d5330def4dcdf65851033946))
* added completing quests with a checkbox on quest cards
  ([d9086c2](https://github.com/terridb/chorequest-frontend/commit/d9086c20c30359d6798ed0bc1c4f0e20a20405c4))
* added creating a household and joining with an invite code, log out on join household page and large setting row size
  ([5c0e83d](https://github.com/terridb/chorequest-frontend/commit/5c0e83da6e20c34b3e2ef41bbda03343ab22860b))
* added creating, copying and deleting household invites in settings
  ([206235a](https://github.com/terridb/chorequest-frontend/commit/206235aa6485a9e9add85110bf1d3d5c6732d99a))
* added custom select component to replace native dropdowns
  ([4ae2e9a](https://github.com/terridb/chorequest-frontend/commit/4ae2e9ae9d5f45a39157cbb64ebbfb5701c2744e))
* added danger button variants
  ([dea78ab](https://github.com/terridb/chorequest-frontend/commit/dea78abe698a83550d1b64d63d962a83adb4b043))
* added deleting a quest on the quest details page
  ([b5aec2d](https://github.com/terridb/chorequest-frontend/commit/b5aec2df7d59a66e7e094653f1a7fa4a02af61c2))
* added disabled state to button component
  ([9b995f8](https://github.com/terridb/chorequest-frontend/commit/9b995f8c2705372dbf2aa6e021c2f32d845452d2))
* added effort and assignment pickers to add quest form
  ([56c01bf](https://github.com/terridb/chorequest-frontend/commit/56c01bf45c0c6853372d317ccd4007cfb35b86c7))
* added effort and member picker components
  ([ec020d6](https://github.com/terridb/chorequest-frontend/commit/ec020d685da84ddde2ce78752e3204d73c6b0ec1))
* added efforts query hook
  ([81b471a](https://github.com/terridb/chorequest-frontend/commit/81b471ab1a07948a91bd0ddc140e06e6561457df))
* added feature flags and hid unfinished features in nav
  ([da2b079](https://github.com/terridb/chorequest-frontend/commit/da2b079f3aeb8b31fd069cb9390a7a95801d3c6b))
* added goal types
  ([4d5f51e](https://github.com/terridb/chorequest-frontend/commit/4d5f51e931fb56ec52bf153574173f2de63cc62b))
* added icon to setting row and made labeled group label optional
  ([c53dc4d](https://github.com/terridb/chorequest-frontend/commit/c53dc4d28db324290211cec737b12d55250c726a))
* added large size variant to button component
  ([bd6b7c9](https://github.com/terridb/chorequest-frontend/commit/bd6b7c9a32cd53711ed75a15da4a1eca3b5c99ec))
* added member role and get member hook
  ([afbc81e](https://github.com/terridb/chorequest-frontend/commit/afbc81ec42b4ea171aff82da87f20315c91cc862))
* added nav, spinner and extra routes
  ([9798413](https://github.com/terridb/chorequest-frontend/commit/979841393df5bc2be1bbd6fb9915590823dc3641))
* added not found page
  ([fe53b1a](https://github.com/terridb/chorequest-frontend/commit/fe53b1a1695399de7dcb2cb12e7ec11a4bf517ad))
* added post request for creating quests to add quest form
  ([8515197](https://github.com/terridb/chorequest-frontend/commit/85151977fd3f29de79efab9284075f1bc63dd97e))
* added quest details page with schedule, rotation and mark as done
  ([be3f3fc](https://github.com/terridb/chorequest-frontend/commit/be3f3fc255b60cc51a1f52761dc35e8993985410))
* added repeat picker component
  ([aa00c93](https://github.com/terridb/chorequest-frontend/commit/aa00c93489519810f1b7df0107137cae5e9545b0))
* added repeat schedule and member picker to add quest form
  ([6f86cfd](https://github.com/terridb/chorequest-frontend/commit/6f86cfdd4644a61f28c376234d588cfd98b1aa43))
* added reusable avatar component
  ([8cabc20](https://github.com/terridb/chorequest-frontend/commit/8cabc20dd121d2d9021718fa25e4b9cafeeafe27))
* added reusable bottom sheet component
  ([6049f97](https://github.com/terridb/chorequest-frontend/commit/6049f972abf1de1da70722d89000f8c256a2b3d6))
* added reusable button component
  ([fd58d6d](https://github.com/terridb/chorequest-frontend/commit/fd58d6d6d8fb2977d29dc1e54c922d597ecd98ba))
* added reusable chip group component
  ([213011b](https://github.com/terridb/chorequest-frontend/commit/213011bed95fba37c17d64753ad18998a678bcb1))
* added reusable date input component
  ([051c0ba](https://github.com/terridb/chorequest-frontend/commit/051c0bae0a9616459fd2b6b48c471c79ad7aec7c))
* added reusable form component and moved add quest form onto form and option picker
  ([ea7e30f](https://github.com/terridb/chorequest-frontend/commit/ea7e30fd2a10f367d87f71eb3570f45a94693c09))
* added reusable form field component
  ([ff337a4](https://github.com/terridb/chorequest-frontend/commit/ff337a42b5421de822f6a3e3aecb4a672298ae81))
* added reusable meter and option picker components
  ([cbeda04](https://github.com/terridb/chorequest-frontend/commit/cbeda046468f5abd8a275f4ab97fc443c2da651d))
* added reusable modal component
  ([899cc55](https://github.com/terridb/chorequest-frontend/commit/899cc550ebdf156172d1cc2ee3c7bff35dcb3d7c))
* added reusable option card and container components
  ([db42ebe](https://github.com/terridb/chorequest-frontend/commit/db42ebe7eab41f00a7b517fa71ce1866774c9f13))
* added reusable segmented control component
  ([cd5bec0](https://github.com/terridb/chorequest-frontend/commit/cd5bec098415e7c9757310a679eea9c854f2aade))
* added reusable setting row component
  ([9aed5f5](https://github.com/terridb/chorequest-frontend/commit/9aed5f567b08ed3531827f7bba5879dca3067489))
* added reusable toggle component
  ([17d555e](https://github.com/terridb/chorequest-frontend/commit/17d555eb9f152da47a8f00b6f4c8feeed41c969d))
* added section title, header toolbar and shared layout classes, renamed form field to labeled group and added
  decorative option cards
  ([27231ac](https://github.com/terridb/chorequest-frontend/commit/27231aca3369a4c5fbfee4f2f8684e78dfe31d64))
* added settings page with household members, leave household and logout
  ([2c8c9d8](https://github.com/terridb/chorequest-frontend/commit/2c8c9d8d144b388196e4ae354dea8083dba7c780))
* added slide animations to bottom sheet open and close
  ([7c15ba0](https://github.com/terridb/chorequest-frontend/commit/7c15ba0f25e47496a6713520063e734a317aab5b))
* added styling and base for header
  ([aca93a3](https://github.com/terridb/chorequest-frontend/commit/aca93a33408067880e6f669b7ba976d0658d6005))
* added task card
  ([f9c7a06](https://github.com/terridb/chorequest-frontend/commit/f9c7a06b3e5d546f53d50f24faceb3b3eca42aae))
* added token refresh and centered auth loading spinner
  ([fe9a22c](https://github.com/terridb/chorequest-frontend/commit/fe9a22cf70313c372270772b4334ddf1be0c523a))
* added types
  ([62436e3](https://github.com/terridb/chorequest-frontend/commit/62436e3020f6d2b74ebcfd667ca44a46f96f758a))
* added user provisioning on login
  ([91070c3](https://github.com/terridb/chorequest-frontend/commit/91070c34b3badbb1e8b7a2e7d5e01fc0b62e6845))
* added welcome and join household pages and redirected household members to quests
  ([14bc92a](https://github.com/terridb/chorequest-frontend/commit/14bc92a5b8a8e6587a0fabf44ad82823e470e65c))
* added welcome page with sign up, log in and a quest card preview
  ([c42b8d2](https://github.com/terridb/chorequest-frontend/commit/c42b8d2d41804673dd144b28387dd6ab427b5a77))
* changed typed input color to ink in add quest form
  ([4608ea4](https://github.com/terridb/chorequest-frontend/commit/4608ea4e3db704c1c14872281ee7f0b461631027))
* Feature/auth
  ([e206ee8](https://github.com/terridb/chorequest-frontend/commit/e206ee8a0bcb5cb3ee68ce24ba77c13832efb69c))
* grouped quests into late, today and future sections
  ([0141db3](https://github.com/terridb/chorequest-frontend/commit/0141db354e39ac7598aca634536a2a9ea4dc7b46))
* integrated Auth0 login/logout flow
  ([77d277e](https://github.com/terridb/chorequest-frontend/commit/77d277e5f6ecf05ac8f1f46e6e73862512485201))
* made bottom sheet content scrollable and locked page scroll while open
  ([aa21102](https://github.com/terridb/chorequest-frontend/commit/aa21102e43412817322c2ab009aaa36cd7bbdedd))
* made option card value optional and let option cards wrap
  ([43b69b2](https://github.com/terridb/chorequest-frontend/commit/43b69b28d5290da26451516d5d83870bd2066f0a))
* made score bar blocks responsive to goal progress
  ([4522814](https://github.com/terridb/chorequest-frontend/commit/4522814b4e413faf4dbcc5d3ba52c2a83c0bb4fa))
* quest board
  ([939935e](https://github.com/terridb/chorequest-frontend/commit/939935ead34eb299421d54de6523624a9b4be6f3))
* redirected signed in users away from welcome, household members away from join household and hid nav outside the app
  ([5c044f8](https://github.com/terridb/chorequest-frontend/commit/5c044f83703016f52cfb3ed3a23f541fd69de8f7))
* replaced hardcoded household id with the current user's household
  ([064d831](https://github.com/terridb/chorequest-frontend/commit/064d8311250acf8bb9dfcd22ce9879661c4377e7))
* reworked add quest form for new quest board design
  ([e6a70ab](https://github.com/terridb/chorequest-frontend/commit/e6a70ab17de2963bdcef34688cc78e77572626a0))
* sent the browser time zone when creating a household
  ([584271e](https://github.com/terridb/chorequest-frontend/commit/584271ef035220f552d406822af6a60b25590a74))
* switched add quest form to react-hook-form with validation and disabled post button
  ([b39f983](https://github.com/terridb/chorequest-frontend/commit/b39f983202116dfe952f2d7293fe5078eec5c279))
* turned add quest form into a quest form that also edits quests and added editing from quest details
  ([6c53e8c](https://github.com/terridb/chorequest-frontend/commit/6c53e8caf43b748178fbf9febef06232a3274a56))
* used first name from auth0 claim when creating the user
  ([8354e62](https://github.com/terridb/chorequest-frontend/commit/8354e62d2f3d2b54a46f9fe73d0d16eaefbf0e6a))
* wired up current household goal into quest board
  ([1fd3aba](https://github.com/terridb/chorequest-frontend/commit/1fd3aba5e0dd6e7a0325e74c1ddc5ad1ed8032f8))

### Bug Fixes

* corrected nav links, lint errors in bottom sheet and delayed loading, and due dates parsed as UTC
  ([972cca3](https://github.com/terridb/chorequest-frontend/commit/972cca3a203dbf7efeddc2cfc7c54ade984578bb))
* enabled Auth0 refresh token fallback
  ([10cbce8](https://github.com/terridb/chorequest-frontend/commit/10cbce87448975d4ef2f59ad187ca43bf0a8093f))
* fix time in dependabot config
  ([dc362b6](https://github.com/terridb/chorequest-frontend/commit/dc362b60076b8c99aba4ce6de038569f267943b9))
* Fixes ([c014a9a](https://github.com/terridb/chorequest-frontend/commit/c014a9a1c173c3442acb4460a314f9d3826617d0))
* hid always same day toggle for daily schedules
  ([ae08544](https://github.com/terridb/chorequest-frontend/commit/ae08544b75c8e3e90f617284dde8bfc2b3ce70e7))
* kept bottom sheet cancel button aligned to the left
  ([a79a1cc](https://github.com/terridb/chorequest-frontend/commit/a79a1cc7d374a5a3bab68edf6c2dcf151b77a598))
* kept previous starting date when date input is cleared
  ([fc72a11](https://github.com/terridb/chorequest-frontend/commit/fc72a113fb4062aa7e422594ef1f80f7b8522c22))
* stopped retrying queries on 4xx responses
  ([664237b](https://github.com/terridb/chorequest-frontend/commit/664237be35e082e02b0a72b47445b4db42ceef57))
