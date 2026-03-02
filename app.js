const express = require("express"); // Importando funções do express
const handlebars = require("express-handlebars"); // Importando funções do express para trabalhar com handlebars
const mongoose = require("mongoose"); // Importando funções do mongoose
const bodyParser = require("body-parser");
const path = require("path");
const session = require("express-session"); // Importando funções do express para sessões
const flash = require("connect-flash"); // Necessario para usar o passport para autenticação
const passport = require("passport"); // Importando funções do passport
require("./middlewares/auth")(passport); // Passando a biblioteca do passport como parâmetro

const app = express(); // Instanciando express em app
app.set("port", process.env.PORT || 8080); // Definindo porta a ser usada pelo servidor

const eventos = require("./routes/eventos"); // Puxando funções de rotas de eventos
const projetos = require("./routes/projetos"); // Puxando funções de rotas de projetos
const usuarios = require("./routes/usuarios"); // Puxando funções de rotas de usuarios

app.use(
  session({
    // Configurações de sessão
    secret: "encontrartepepifpr2020", // Senha de segurança. Pode ser qualquer coisa.
    resave: true,
    saveUninitialized: true,
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use(flash()); // Iniciando a função flash, necessaria para autenticação do passport

app.use((req, res, next) => {
  // Iniciando variaveis globais do projeto
  res.locals.user = req.user || null;
  res.locals.eDocente = () => {
    if (res.locals.user.tipo === "Docente") return res.locals.user.tipo;
  };
  res.locals.eAluno = () => {
    if (res.locals.user.tipo === "Aluno") return res.locals.user.tipo;
  };
  res.locals.eExterno = () => {
    if (res.locals.user.tipo === "Externo") return res.locals.user.tipo;
  };
  res.locals.eAdmin = () => {
    if (res.locals.user.eAdmin == 1) return 1;
    else return null;
  };
  next();
});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.engine(
  "handlebars",
  handlebars({
    // Configurando handlebars
    defaultLayout: "main",
    runtimeOptions: {
      allowProtoPropertiesByDefault: true,
      allowProtoMethodsByDefault: true,
    },
  })
);
app.set("view engine", "handlebars"); // Configurando a view engine do projeto como handlebars

app.use(express.static(path.join(__dirname, "public"))); // Configurando pasta estatica do projeto como 'public'

mongoose.Promise = global.Promise; // Configurações do mongoose e conexão com o MongoDB
mongoose
  .connect(
    "mongodb+srv://db-user:Jkpc6wG3QZkQcVOD@encontrarte.xw7bu.mongodb.net/EncontrArte?retryWrites=true&w=majority",
    {
      useFindAndModify: false,
      useNewUrlParser: true,
      useUnifiedTopology: true,
      useCreateIndex: true,
    }
  )
  .catch((err) =>
    console.log("Houve um erro ao se conectar ao MongoDB: " + err)
  );

app.get("/", (req, res) => {
  // Rota raíz do site -> HOME
  res.render("index");
});

app.get("/sobre-nos", (req, res) => {
  // Rota a partir da raíz do site -> Sobre-nos
  res.render("sobre-nos");
});

app.get("/faq", (req, res) => {
  // Rota a partir da raíz do site -> FAQ
  res.render("faq");
});

app.get("/notas", (req, res) => {
  // Rota a partir da raíz do site -> Notas
  res.render("notas");
});

app.get("/sugestoes", (req, res) => {
  // Rota a partir da raíz do site -> Sugestões
  res.render("sugestoes");
});

// Chama os arquivos de rota
app.use("/eventos", eventos); // Rotas de eventos
app.use("/projetos", projetos); // Rotas de projetos
app.use("/usuarios", usuarios); // Rotas de usuarios

app.listen(app.get("port"), () => console.log("Acesse em localhost:8080")); // Função para rodar o servidor na porta seleciona
