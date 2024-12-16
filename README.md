# À propos de l'application Flashquizz frontend

* Licence : [AGPL v3](http://www.gnu.org/licenses/agpl.txt) - Copyright Région Nouvelle Aquitaine
* Propriétaire(s) : CGI
* Mainteneur(s) : CGI
* Financeur(s) : Région Nouvelle Aquitaine
* Description : Module permettant de lancer des quizz interactifs

## Getting Started

First, you need to run [flashquizz-api](https://git-pic1.support-ent.fr/CGI/app-flashquizz/flashquizz-api) before flashquizz-frontend

After, you can run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## With docker

```bash
# available CLI
./cli.sh install runDev

# running test
./cli.sh test
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Run local environment

### Get your WSL IP Address

Open a terminal in your WSL and type `ifconfig`

This displays all networks on your WSL

```bash
> ifconfig
[...]
eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1400
  inet 172.17.40.241  netmask 255.255.240.0  broadcast 172.17.47.255
  inet6 fe80::215:5dff:fe13:6be3  prefixlen 64  scopeid 0x20<link>
  ether 00:15:5d:13:6b:e3  txqueuelen 1000  (Ethernet)
  RX packets 9512  bytes 6594186 (6.5 MB)
  RX errors 0  dropped 0  overruns 0  frame 0
  TX packets 3742  bytes 1273659 (1.2 MB)
  TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0
[...]
```

Your WSL IP Address is **172.17.40.241**

### Add IP Address to your hosts

Open your windows /etc/hosts file and add this IP address to localdev

```bash
# /etc/hosts
172.17.40.241 localdev
```

Open your /etc/hosts in your WSL 

```bash
# /etc/hosts
172.17.40.241 localdev
```

The application can now be run from localhost:3000 and localdev:3000

## Add a new provider

Add in .env your keycloak informations

```bash
# .env
LOCALHOST_KEYCLOAK_ID=flashquizz
LOCALHOST_KEYCLOAK_SECRET=A48tbgcY9VyKxuS5OrhMR1sWl5UJCIzS
LOCALHOST_KEYCLOAK_ISSUER=http://localhost:9001/realms/localhost
```

Add your provider to NEXTAUTH_PROVIDERS

```bash
# .env
NEXTAUTH_PROVIDERS=localhost,<your-provider>
```

If your host is different of your provider, add specific rule in `auth.mapper.ts`

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.