# Changelog

## [0.3.0](https://github.com/aicore8/ai-voice/compare/v0.2.1...v0.3.0) (2026-11-28)


### New Features

* megaphone item raises the voice range ([35c90fd](https://github.com/aicore8/ai-voice/commit/35c90fde9459dd3d78f38a3e366f00cdd169b723))
* radio item and moving mouths ([7bf0159](https://github.com/aicore8/ai-voice/commit/7bf015970d120a6d2c4a5dba441e04b737545e27))
* **voice:** the radio and megaphone go off as soon as their item leaves the inventory ([549dac2](https://github.com/aicore8/ai-voice/commit/549dac2e5fec2215acdb2ce1087b4673c18b4a1d))


### Bug Fixes

* a megaphone holder back in scope gets the prop again ([0523463](https://github.com/aicore8/ai-voice/commit/05234635d0ed7afd62814f260b11db43be14408f))
* forget megaphone holders gone from scope, radio sweep drops players off the radio ([fc7dc90](https://github.com/aicore8/ai-voice/commit/fc7dc90535c9194d68324aa4ce5cf5e5f5d94695))
* forgotten megaphone holders are looked for every 5 s and get the prop back ([a1acae8](https://github.com/aicore8/ai-voice/commit/a1acae84af128a1db7a4b6d90be2ae79808dbaf4))
* megaphone checked on the server with local props from a bag, radio item sweep, item rule on rejoin ([78bc620](https://github.com/aicore8/ai-voice/commit/78bc6206cb7b5a4af5732467cbb4ea09d675ec41))
* **megaphone:** clear stale bags on start ([1821d2e](https://github.com/aicore8/ai-voice/commit/1821d2e2ec9b845dd70b37cce3bbcd3a5db5361f))
* radio item rule checked live, refused joins answered like any refusal, megaphone cleaned up on stop ([4772bc1](https://github.com/aicore8/ai-voice/commit/4772bc1f879cef6e93ea01e8b9df11a2f14723a1))
* the server asks for the radio item, and the talking face job follows its switch ([2cd3c02](https://github.com/aicore8/ai-voice/commit/2cd3c02db703471c1e51a065b915ed950a17522d))


### Performance

* **voice:** follow routing bucket changes from the event instead of a 1 s poll ([ab7c1c3](https://github.com/aicore8/ai-voice/commit/ab7c1c3c528a9f05f9986f50bde5e7b83acbcf5f))


### Documentation

* radio item rule decided, sweep described ([e6fc936](https://github.com/aicore8/ai-voice/commit/e6fc93670b05d1ee8b2342b7f3ca2ff37af4a4ea))
* the megaphone item ships with ai-inventory ([149d21a](https://github.com/aicore8/ai-voice/commit/149d21aad4345da691ae2b3678a345aad054985e))

## [0.2.1](https://github.com/aicore8/ai-voice/compare/v0.2.0...v0.2.1) (2026-11-18)


### Miscellaneous Chores

* rename aifivem to aicore8 (aicore8.com, github.com/aicore8, [@aicore8](https://github.com/aicore8) npm scope) ([2a38640](https://github.com/aicore8/ai-voice/commit/2a386403b11cdebd84003edd875414f203329ba5))

## [0.2.0](https://github.com/aicore8/ai-voice/compare/v0.1.5...v0.2.0) (2026-11-16)


### New Features

* **voice:** per-player proximity range on FiveM Enhanced build 177+, one spatial channel per bucket ([cd05167](https://github.com/aicore8/ai-voice/commit/cd05167e24e4fd89d9589e3272501eead11092f6))


### Bug Fixes

* **voice:** range probe back to the throw rule; client range override noted as unverified ([6999d90](https://github.com/aicore8/ai-voice/commit/6999d90c96781e7848d81c71c7a733220013e343))
* **voice:** range set before joining, rewritten every second, probe checks the native's answer ([c72202b](https://github.com/aicore8/ai-voice/commit/c72202b77da1ca20647c47f7c5abbd36b30b779b))


### Code Refactoring

* **voice:** per-player range in its own module ([0461d35](https://github.com/aicore8/ai-voice/commit/0461d35c7dd8630599db6f807975b89cb13404bc))

## [0.1.5](https://github.com/aicore8/ai-voice/compare/v0.1.4...v0.1.5) (2026-11-02)


### Documentation

* install from the release zip ([6309fd7](https://github.com/aicore8/ai-voice/commit/6309fd7bfda5e68cc21e843db8bef2b655fc6fca))


### Miscellaneous Chores

* build files are no longer in git, the release zip carries them ([6112a60](https://github.com/aicore8/ai-voice/commit/6112a6020a9b5d37a96cc6d16f882f702bb2521c))

## [0.1.4](https://github.com/aicore8/ai-voice/compare/v0.1.3...v0.1.4) (2026-11-02)


### Code Refactoring

* import the shared packages from [@aicore8](https://github.com/aicore8) ([96a9dff](https://github.com/aicore8/ai-voice/commit/96a9dffd8476c943edae35f704b7949ab971b271))

## [0.1.3](https://github.com/aicore8/ai-voice/compare/v0.1.2...v0.1.3) (2026-11-01)


### Code Refactoring

* feature folders, side entries that only import, panel schema per tab ([0ba39c8](https://github.com/aicore8/ai-voice/commit/0ba39c8433b5b7a1227cbb040cb1d0905cb5e78a))

## [0.1.2](https://github.com/aicore8/ai-voice/compare/v0.1.1...v0.1.2) (2026-10-31)


### Miscellaneous Chores

* rebuild with the current lib ([15eb431](https://github.com/aicore8/ai-voice/commit/15eb431574a1981fbdd0f160721007fb47b5e3a7))

## [0.1.1](https://github.com/aicore8/ai-voice/compare/v0.1.0...v0.1.1) (2026-10-31)


### Miscellaneous Chores

* rebuild with the current lib ([e15b88a](https://github.com/aicore8/ai-voice/commit/e15b88a922bbfd3a9073250cab8668a38626e2ab))
* rebuild with the current lib ([5e71438](https://github.com/aicore8/ai-voice/commit/5e714381165a35d87a88293a514a164868bb35eb))
* rebuild with the current lib ([b7ce6bb](https://github.com/aicore8/ai-voice/commit/b7ce6bb8f8ef5aa71f54b1de7e65bd8119c475f8))
* rebuild with the current lib ([0bcc2c6](https://github.com/aicore8/ai-voice/commit/0bcc2c6ecdeee3c1b04ef68960037364585f81bd))
* rebuild with the current lib ([d5bef99](https://github.com/aicore8/ai-voice/commit/d5bef99739aa26f577bc5b37eb138d9912984cd2))
* rebuild with the current lib ([0c23d0b](https://github.com/aicore8/ai-voice/commit/0c23d0b04d3b8c04cb56eac1ccd18635214330bc))
