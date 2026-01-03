# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Installation

```
$ yarn
```

### Local Development

```
$ yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Try the slot machine demo locally

1. From the repo root, change into the site workspace:

   ```bash
   cd website
   ```

2. Install dependencies if you have not already:

   ```bash
   yarn
   ```

3. Start the dev server (binding to all interfaces so remote browsers or tunnels can reach it):

   ```bash
   yarn start --host 0.0.0.0 --port 3000
   ```

4. Open [http://localhost:3000/slot-machine](http://localhost:3000/slot-machine) in your browser to play the neon slot machine page.

### Build

```
$ yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Deployment

Using SSH:

```
$ USE_SSH=true yarn deploy
```

Not using SSH:

```
$ GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
