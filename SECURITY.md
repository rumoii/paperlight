# Security policy

## Reporting a vulnerability

Please **do not** report security problems in public issues, pull requests or discussions.

Report them privately through GitHub: **Security → Report a vulnerability** on the repository page ([direct link](https://github.com/rumoii/paperlight/security/advisories/new)). Only you and the maintainer can see the report.

Please include:

- the affected version or commit;
- the part involved: the web starter, the specimen, the Remotion ink engine, or the token build script;
- steps to reproduce;
- what an attacker could do, and what they need first.

## Scope

paperlight ships templates and code that agents copy into other people's pages and videos. In scope, for example:

- markup or script injection through the web starter's or specimen's handling of text, colors or illustration paths;
- an illustration path or option that makes the ink engine hang or exhaust memory far beyond its size;
- `build_tokens.mjs` reading or writing files outside the skill folder.

Out of scope: problems that need an attacker to already control your machine, your agent or your Node installation, and bugs in browsers, Node or Remotion themselves (report those upstream).

## Supported versions

| Version | Security fixes |
| --- | --- |
| 0.1.x | Yes |

## Response

You will get an acknowledgement within a week. Fixes are released as a patch version and credited in the release notes unless you prefer otherwise.
