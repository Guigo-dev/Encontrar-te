# Documentação EncontrAr-te

## Requisitos

### Sistema Operacional

Ubuntu 20.04.1 LTS 64 bits

Windows 7 64 bits

### Linguagens de programação utilizadas

* HTML 5
* CSS 3
* JavaScript 6

### Outros conhecimentos necessários para o desenvovimento do site

Caso esteja continuando o projeto, e não tenha conhecimento de alguma linguagem de programação ou de outra ferramentas faladas a seguir, sugiro que vá para a parte sobre "Desenvolvimento" mais a baixo (depois da lista de dependências).

#### NodeJS

NodeJS é um runtime de Javascript, que nos permite utilizar essa linguagem de programação em outros lugares além do frontend das páginas web. No nosso caso, utilizamos para programar o lado do servidor do site.

Baixe NodeJS pelo link oficial:

<https://nodejs.org/download/release/v10.19.0/>

Instalação sem segredos, apertando “next” em todas as páginas.

Após o término da instalação verifique se foi instalado com sucesso com os comandos “node -v” e “npm -v” no prompt de comando.

Versão do Node do projeto: 10.19.0

Versão do NPM do projeto: 6.14.4

#### MongoDB

Nós utilizamos o banco de dados não relacional, MongoDB, através do serviço de  banco de dados na nuvem, MongoDB Atlas, disponibilizada pelo site oficial do MongoDB em:

<https://www.mongodb.com/cloud/atlas>

## Extraindo e executando o projeto

Escolha uma pasta de sua preferência no computador, e extraia a pasta EncontrAr-te de dentro do arquivo zip.

Após extrair o projeto, abra o prompt de comando dentro da pasta do projeto e execute o comando, “npm install”, para instalar todas as dependências do projeto.

Para executar o projeto, você deverá executar o comando “npm start”, no prompt de comando, dentro da pasta do projeto.

Após ter executado estes comandos com sucesso, vocẽ poderá acessar o projeto pelo navegador de sua preferência com o link <http://localhost:8080>.

## Conhecendo o projeto

### Estrutura de pastas

A estrutura de pastas do projeto é organizada nas seguintes especificações:

/EncontrAr-te = Contém as pastas e arquivos do projeto. Pasta raíz.

/EncontrAr-te/controllers = Arquivos que contém as funções que devem ser feitas dependendo de acordo com a requisição.

/EncontrAr-te/middlewares = Middlewares que criados para o no nosso projeto.

/EncontrAr-te/models = Arquivos de Schema do Mongoose. Modelos para o banco de dados.

/EncontrAr-te/public = Arquivos CSS, JS e Imagens que servem para a estilização das páginas do site.

/EncontrAr-te/routes = Arquivos que servem como referência para o ExpressJS saber para onde encontrar a função específica para uma requisição.

/EncontrAr-te/views = Arquivos Handlebars para a construção do corpo das páginas do site.

/EncontrAr-te/app.js = Arquivo principal(“main”) do projeto.

/EncontrAr-te/package.js = Arquivo de configuração do projeto. Aqui aparecem informações como: nome do projeto, autor, dependências(bibliotecas) e suas versões, comandos/scripts do npm, licenças, descrição, etc.

### Dependências do projeto

Ao longo das próximas partes da documentação do nosso projeto vamos comentar rapidamente sobre as bibliotecas que utilizamos, porém não nos aprofundaremos muito. Se você precisar de mais informações para o entendimento mais detalhado de alguma biblioteca que usaremos, você poderá recorrer aos links disponibilizados abaixo ou fazer pesquisas por conta.

#### Lista de dependências

| Nome | Link da documentação |
| ------------ | ------------ |
| bcryptjs | <https://www.npmjs.com/package/bcryptjs> |
| body-parser | <https://www.npmjs.com/package/body-parser> |
| connect-flash | <https://www.npmjs.com/package/connect-flash> |
| express | <http://expressjs.com/pt-br/guide/routing.html> |
| express-handlebars | <https://www.npmjs.com/package/express-handlebars> |
| express-session | <https://www.npmjs.com/package/express-session> |
| html-pdf | <https://www.npmjs.com/package/html-pdf> |
| mongoose | <https://mongoosejs.com/docs/guide.html> |
| multer | <https://www.npmjs.com/package/multer> |
| nodemailer | <https://nodemailer.com/about/> |
| passport | <http://www.passportjs.org/> |
| passport-local | <http://www.passportjs.org/packages/passport-local/> |
| qrcode | <https://www.npmjs.com/package/qrcode> |
| nodemon | <https://github.com/remy/nodemon#nodemon> |

## Desenvolvimento

Se você vai dar continuidade no projeto, modificando o código e atualizando-o, necessita-se tanto de conhecimentos sobre as linguagens utilizadas (html, css e javascript) como também é aconselhável que já tenha experiência com Node e Express.

Caso não tiver muita experiência ainda em algum destes, recomendo aprende-los primeiramente antes de modificar o projeto (Veja algumas intruções mais ao fim de desenvolvimento na sessão "Caso não tenha algum dos conhecimento necessários").

### Express

Express é um dos frameworks mais populares entre os desenvolvedores que utilizam NodeJS e foi nossa escolha para o projeto pela simplicidade, agilidade e a fácil compreensão da biblioteca. Primeiramente, vou mostrar o básico dessa biblioteca e como nós a utilizamos.

Exemplo 1:

```javascript
const express = require(‘express’);
const app = express();
```

No exemplo acima importamos a biblioteca do express(na primeira linha) e depois criamos uma instância do express em app(segunda linha).

Exemplo 2:

```javascript
app.get(“/”, (requisição, resposta) => {
  res.render(‘index’);
);
app.post(“/nome_da_rota”, middleware, async função(req, res) => {
  código a ser executado;
);
```

Aqui temos a estrutura básica das funções de get e post do Express. Sendo o “app”, uma instância de Express, que chama as funções get, post, entre outras. Essas duas funções acima, têm aparentemente a mesma estrutura, mudando apenas como elas funcionam por dentro*. Os parâmetros dessas funções são em sequência: o nome da rota entre aspas duplas, um middleware ou mais se for necessário, podendo ser omitido, e por último uma função, que pode anônima e/ou assíncrona, com requisição(req ou request) e resposta(res ou response) passados como parâmetro. Dentro dessa função é onde dizemos o que o servidor deve responder ao cliente. Pegamos a requisição e manipulamos-a. Em seguida devolvemos alguma resposta ao cliente podendo ser um redirecionamento, renderização de uma página, etc.
Na primeira parte do exemplo 1, temos o primeiro parâmetro da função sendo só uma “/” o que significa que essa é a raíz do site. Outra curiosidade é que na parte de renderização que aparece no corpo da função anônima que é o segundo parâmetro de get, temos “res.render(‘index’)”. Esse index, significa que ele está pegado de dentro de views, o arquivo chamado “index.handlebars” para renderizar.  Falaremos mais sobre isso mais para frente.

Exemplo 3

```javascript
app.use(“/eventos”, eventos);
```

Nesse exemplo, o app está chamando a função “use” que serve para chamar de outro arquivo as rotas que serão usadas por ele. Essa função serve como um apoio para a rota principal. Assim, quando alguém acessa a localhost:8080, ele acessa a home do site ou a raíz. Quando alguém acessa localhost:8080/eventos, que é o primeiro parâmetro da função “use”, ele estará acessando as rotas de dentro do arquivo eventos.js, que é o que a variável do segundo parâmetro faz.

### Mongoose

Essa biblioteca é uma ODM para MongoDB. Com ela criamos os schemas(parecido com tabelas SQL), e fazemos operações no banco de dados. Para começar, fizemos algumas configurações no app.js para estabelecer a conexão com o banco.

#### Conexão com o banco

Exemplo 4

```javascript
const mongoose =  require(‘mongoose’);
  ...
mongoose.Promise = global.Promise;
mongoose.connect("mongodb+srv://db-user:Jkpc6wG3QZkQcVOD@encontrarte.xw7bu.mongodb.net/EncontrArte?retryWrites=true&w=majority", {
  useFindAndModify: false,
  useNewUrlParser: true,
  useUnifiedTopology: true
}).catch(err => console.log("Houve um erro ao se conectar ao MongoDB: " + err));
```

Na primeira linha importamos o mongoose, para podermos configurá-lo. Na terceira linha alteramos uma variável da nossa instância do mongoose. Essa variável é uma configuração global para podermos utilizar Promises no Mongoose. Em versões posteriores dessa biblioteca, essa configuração não é necessária. Na quarta linha chamamos a função conecte. Essa função pega o primeiro parâmetro, que (no nosso caso) é o link de conexão com o MongoDB Atlas, e tenta se conectar ao banco. Caso algo dê errado, ele imprime no console uma mensagem de erro. O segundo parâmetro da função connect, são algumas configurações de permissão do mongoose.

#### Schemas

Como já foi comentado, o MongoDB não é um banco de dados relacional que usa SQL. Sendo assim, existem várias coisas que são diferentes de outros bancos de dados. Primeiro, não existem tabelas no MongoDB. O mais próximo de tabelas que podemos ter são os Schemas. Um Schema recebe um nome e vários atributos, assim como uma tabela.

Exemplo 5

```javascript
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ExemploSchema = new Schema({
  texto: {
    type: String
  },
  numero: {
    type: Number
  },
  booleano: {
    type: Boolean
  },
  referencia_outro_schema: {
    type: Schema.Types.ObjectId,
    ref: ‘OutroSchema’
  },
});

mongoose.model("ExemploSchema", ExemploSchema);

```

No exemplo 5, mostramos como criamos um schema novo. Esse exemplo poderia estar em um arquivo “ExemploSchema.js” dentro da pasta models do projeto.

#### Controllers

Em um controller é onde criamos as funções referentes a um schema como por exemplo a criação ou alteração no banco de dados. Essas funções geralmente são funções assíncronas que são exportadas por padrão para serem utilizadas nas chamadas de get ou post do projeto. Por isso todas elas tem como parâmetros request e response.

Exemplo 6

```javascript
require("../models/ExemploSchema");
const ExemploSchema  = mongoose.model(ExemploSchema);

module.exports = {
  async criar(req, res) {
    const corpo_pagina = req.body;
    await ExemploSchema.create(corpo_pagina).catch(err => console.log(err));
    res.redirect('/alguma/pagina);
  },
};
```

No exemplo acima temos um exemplo bem simples de um controller. Nele criamos uma instância de ExemploSchema e logo depois dentro de “module.exports = [...]”, criamos nossas funções assíncronas. Na função do exemplo, pegamos as informações do corpo da página a partir da variável req(que é um objeto que contém várias informações que vem do cliente), e usamos ela para criar um novo objeto dentro do banco de dados com a função “create” do ExemploSchema. Depois, como resposta do servidor, o cliente será redirecionado para “/alguma/pagina”.

### Routes e Middlewares

Os arquivos de rota são usados para indicar o que o servidor deve fazer quando um cliente acessar determinada rota.

Exemplo 7

```javascript
const { acesso } = require("../middlewares/acesso");

const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const EventoController = require("../controllers/EventoController");
const ParticipanteEventoController = require("../controllers/ParticipanteEventoController");

router.get('/listar_eventos', EventoController.listar);
router.get('/mostrar_evento/:id_evento', EventoController.mostrar);
router.post('/pesquisar_evento', EventoController.listar);
router.post('/criar_participante', acesso, ParticipanteEventoController.criar);

module.exports = router;
```

No Exemplo acima temos uma parte do código fonte do projeto. Esse arquivo de rota se chama “eventos.js” e ele é perfeito para mostrar como funciona o roteamento e os middlewares.

Começando pelo roteamento. Importamos o Express e criamos uma instância do Router do Express com o nome de router. E a partir desse router criamos as rotas que nem fazemos no app.js. Nesse caso podemos ver que a função que passamos para o router.get e post não são feitas diretamente. Nós importamos as funções dos arquivos controllers e chamamos qual função queremos para cada rota.

Na primeira linha, nós importamos a função “acesso” do arquivo “acesso.js” e chamamos essa função depois do parâmetro de rota do router.get ou post. Essa função(acesso) verifica se uma pessoa está ou não logada. Se a pessoa estiver logada, o servidor passa para a função que está como terceiro parâmetro do router.get ou post. Se ela não estiver logada ela redireciona para a página home.

Exemplo 8

```javascript
module.exports = {
  acesso: function(req, res, next) {
    if (req.isAuthenticated()) {
      return next();
    }
    res.redirect('/');
  },
};
```

Nesse exemplo, é mostrado como funciona o middleware de acesso.

### Caso não tenha algum dos conhecimento necessários

#### Sobre as Linguagens de programação

Caso ainda não tenha conhecimento sobre as linguagens de programação HTML, CSS e JavaScript, recomendo ir atrás de video aulas no youtube que mostrem pelo menos o básico deles, ou se preferir, aulas mais completas e mais demoradas. Caso queira aulas mais completas de HTML, CSS e javascript, recomendo os videos do canal "Curso em Vídeo", que apesar de serem cursos um pouco grande, eles acabam sendo bem completos e atualizados para 2021/2022.

* Canal do curso em vídeo: <https://www.youtube.com/c/CursoemV%C3%ADdeo>
* Curso de HTML e CSS: <https://www.youtube.com/playlist?list=PLHz_AreHm4dkZ9-atkcmcBaMZdmLHft8n>;
* Curso de javascript: <https://www.youtube.com/playlist?list=PLHz_AreHm4dlsK3Nr9GVvXCbpQyHQl1o1>;

Observações: o curso de HTML e CSS do "Curso e Vídeo" estão divididos em cinco módulos, mas creio que apenas o módulo 1 é suficiente para saber bastante sobre HTML e um pouco de CSS. Caso queira aprender mais, o canal têm vários outros cursos, desde os outros módulos desse mesmo curso (atualmente em 2022 apenas até o tercero módulo) como também cursos diferenciados como GitHub.

#### Sobre Node e Express

Caso tenha conhecimento das linguagens de programação utilizadas no site, mas não tenha sobre Node e Express, recomendo também buscar sobre eles. Por sua vez recomendo um site (LuizTolls) e um outro canal do Youtube (Victor Lima) que pode ajudar a aprender Node e Express

* Site LuizTolls: <https://www.luiztools.com.br/>
* Canal do Victor Lima: <https://www.youtube.com/channel/UC_issB-37g9lwfAA37fy2Tg>
* Playlist da aula de NodeJS: <https://www.youtube.com/playlist?list=PLJ_KhUnlXUPtbtLwaxxUxHqvcNQndmI4B>

Observações: Esses dois me ajudaram bastante, principalmente no começo da minha jornada com o NodeJS, e acredito que possa tirar bastante dúvidas. O site tem vários posts sobre Node que podem ajudar bastante. Já o canal têm um curso bem completo sobre Node, mas além de Node ele ensina sobre diversas coisas, como Express, Sequelize, Handlebars, Middlewares, etc. O curso  também ensina sobre MongoDB que é o banco de dados do site, e ainda, ensina um pouco sobre o Heroku (mais ao fim do curso) que é o site que hospeda o site.

Uma coisa importante de se ressaltar, é que o curso está um pouco desatualizado, mas apesar de desatualizado ainda assim recomendo, pois o projeto do site tecnicamente também está com as "ferramentas" desatualizadas. Nas versões atuais dessas "ferramentas" algumas sintaxes de comandos/códigos foram mudados, e consequentemente alguns comandos não estão funcionando nas verções atuais. Caso na hora de aprender não funcione algum comando, é justamente por causa destas ferramentas estarem atualizadas. Caso esteja aprendendo, para resolver estes problemas busque ou nos comentários e sites as novas sitaxes dos códigos, ou até mesmo baixe as mesmas versões que o professor utiliza (é o que eu mais recomendo tendo em vista que no projeto do site também está desatualizado).


## Outras bibliotecas

Agora que você já conhece o básico do projeto, podemos falar como outras bibliotecas trabalham para o nosso projeto.

### Passport

Essa biblioteca em conjunto com outras duas bibliotecas, servem para a autenticação de usuários. As bibliotecas ‘express-session’ e ‘flash’, são utilizadas pelo ‘passport’ para poder realizar suas funções.

Exemplo 9

```javascript
const session = require('express-session');
const flash = require('connect-flash');
const passport = require('passport');
require("./middlewares/auth")(passport);
...
app.use(session({
  secret: "encontrartepepifpr2020",
  resave: true,
  saveUninitialized: true
}));

app.use(passport.initialize());
app.use(passport.session());

app.use(flash());
```

No exemplo 9, importamos e configuramos as bibliotecas, no arquivo “app.js”. Essas configurações devem ser feitas nessa ordem, para não gerar conflitos no código. Para mais informações acesse a documentação das bibliotecas.

Exemplo 10

```javascript
require("../models/Usuario");

const bcrypt = require('bcryptjs');
const express = require('express');
const localStrategy = require("passport-local").Strategy;
const mongoose = require('mongoose');

const Usuario = mongoose.model('Usuario');

module.exports = function(passport) {
  passport.use(new localStrategy({usernameField: 'email', passwordField: 'senha'}, async (email, senha, done) => {
    await Usuario.findOne({ email: email })
    .then(async usuario => {
      if(!usuario){
        return done(null ,false, { message: "Esta conta não existe" });
      };
      await bcrypt.compare(senha, usuario.senha, (err, baten) => {
        if (baten) {
          return done(null, usuario);
        } else {
          return done(null,false, { message: "Senha incorreta" });
        }
      });
    }).catch(err => console.log(err));
  }));

  passport.serializeUser((usuario, done) => {
    done(null, usuario.id);
  });

  passport.deserializeUser((id, done) => {
    Usuario.findById(id, (err, usuario) => {
      done(err, usuario);
    });
  });
};
```

Esse trecho de código foi retirado de “auth.js”, o middleware de autenticação do passport. Aqui temos as configurações do middleware para verificar se um usuário existe. Se existir, verificamos se a senha passada bate com a do banco de dados e prosseguimos.

### Multer

Essa biblioteca é utilizada para pegar arquivos passados pela requisição e baixá-los na pasta uploads do projeto. Esses arquivos serão mandados para o banco de dados e excluídas da pasta do projeto.

Exemplo 11

```javascript
const crypto = require('crypto');
const multer = require('multer');

module.exports = {
  storage: multer.diskStorage({
    destination: function(req, file, cb) {
      cb(null, "uploads");
    },
    filename: function(req, file, cb) {
      crypto.randomBytes(16, (err, hash) => {
        if (err) cb(err);

        const fileName = `${hash.toString('hex')}-${file.originalname}`;
        cb(null, fileName);
      })
    }
  }),
  limits: {
    fileSize: 3 * 1024 * 1024
  },
  fileFilter: function(req, file, cb) {
    const allowedMimes =[
      'image/jpeg',
      'image/pjpeg',
      'image/png',
      'image/gif',
    ];

    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type."));
    }
  }
};
```

Aqui temos as configurações do multer como: pasta onde o arquivo será baixado, nome do arquivo, tipos de arquivos aceitos, tamanho máximo do arquivo, entre outras configurações que podem ser adicionadas. Para mais informações, acesse o link da biblioteca.

Exemplo 12

```javascript
const multerConfig = require("../config/multer");
const multer = require('multer');
const upload = multer(multerConfig);
...
router.post('/meus_projetos/criar_projeto', acesso, upload.array('images', 5), ProjetoController.criar);
…
```

No exemplo 12, mostramos como nós utilizamos o multer. Primeiro puxamos as configurações do multer, importamos a biblioteca e então criamos uma instância do multer chamado upload. Essa instância do multer é usada como middleware nas rotas post, para interceptar os arquivos e processar eles.

### Nodemailer

Essa biblioteca é utilizada para escrever e enviar emails.

Exemplo 13

```javascript
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "projetoencontrarte2020@gmail.com",
    pass: "*********"
  }
});

module.exports = transporter;
```

Primeiro temos o arquivo de configurações do nodemailer, chamado “mailer.js”. Aqui colocamos informações de host, porta, segurança, email e senha.

Exemplo 14

```javascript
const transporter = require("../config/mailer");
...
transporter.sendMail({
        from: "Projeto EncontrAr-te <projetoencontrarte2020@gmail.com>",
        to: `${usuario.email}`,
        subject: 'Recuperação de senha',
        html: `
          <h1>Para mudar sua senha.</h1>
          <a href="http://localhost:8080/usuarios/mudar_senha/${token}">Clique aqui</a>
        `
      }).catch(err => console.log(err));
```

No exemplo 14, mostramos como utilizamos o transporter. Importamos o transporter do mailer.js, e para enviar um email utilizamos a função transporter.sendMail({ from: , to: , subject: , html: }), passando o email de origem, o email do destinatário, o título e o conteúdo.

### HTML2PDF

Essa biblioteca serve para transformar html em pdf.

Exemplo 15

```javascript
const pdf = require('html-pdf');
…
const html = ` … código html ... `
var options = { orientation: 'landscape' };
pdf.create(html, options).toFile(`./pdfs/nome_do_pdf.pdf`);
```

Aqui importamos a biblioteca e para criar um pdf usamos a função pdf.create().toFile(), passando o html e as configurações no “create” e o endereço no qual vamos salvar o arquivo pdf gerado.

### QRCODE

Essa biblioteca serve para gerar qrcode.

Exemplo 16

```javascript
const qrcode = require('qrcode');
...
qrcode.toDataURL(`localhost:8081/usuarios/meus_eventos/participante_presenca/qrcode/${id_evento}/${usuario._id}`, (err, src) => {
          res.render('usuarios/eventos/mostrar_evento', { evento, src });
        });
```

Esse exemplo foi retirado do arquivo “EventoController.js” do projeto. Aqui mostramos como nós utilizamos essa biblioteca. Primeiro importamos ela e depois geramos um qrcode a partir de uma url através da função qrcode.toDataURL() passando a url e uma função anônima de callback. No nosso caso, a função de callback redireciona para a página de mostrar evento, passando o qrcode(src) para a renderização.

## Considerações finais

Mostramos o básico de como funciona o nosso projeto por dentro. Existem ainda algumas coisas mais específicas no código que não foram abordadas aqui, mas que poderão ser entendidas buscando nas documentações, na internet ou até mesmo sendo deduzidas lendo o código fonte.