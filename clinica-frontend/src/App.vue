<template>
  <div class="container">

    <h1>Clínica Online 🏥</h1>

    <div class="card">
      <h2>Cadastro</h2>
      <input v-model="nome" placeholder="Nome" />
      <input v-model="email" placeholder="Email" />
      <input v-model="senha" type="password" placeholder="Senha" />
      <button @click="cadastrar()">Cadastrar</button>
    </div>

    <div class="card">
      <h2>Login</h2>
      <input v-model="emailLogin" placeholder="Email" />
      <input v-model="senhaLogin" type="password" placeholder="Senha" />
      <button @click="login()">Entrar</button>
    </div>

    <div class="card">
      <h2>Buscar CEP</h2>
      <input v-model="cep" placeholder="Digite o CEP" />
      <button @click="buscarCep()">Buscar</button>

      <p v-if="endereco">
        {{ endereco.logradouro }} - {{ endereco.bairro }} - {{ endereco.localidade }}
      </p>
    </div>

<p v-if="sucesso" style="color: green; text-align: center;">
  {{ sucesso }}
</p>

<p v-if="erro" style="color: red; text-align: center;">
  {{ erro }}
</p>

  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      nome: "",
      email: "",
      senha: "",
      emailLogin: "",
      senhaLogin: "",
      cep: "",
      endereco: null,
      erro: "",
      sucesso:"",
    };
  },
  methods: {
    async cadastrar() {
      try {
        const res = await axios.post("http://localhost:3000/cadastro", {
          nome: this.nome,
          email: this.email,
          senha: this.senha,
        });
        this.sucesso = res.data.mensagem
      } catch (err) {
        this.erro = "";
      }
    },

    async login() {
      try {
        const res = await axios.post("http://localhost:3000/login", {
          email: this.emailLogin,
          senha: this.senhaLogin
        });

        this.sucesso = "Login realizado com sucesso!";
        this.erro = "";
        localStorage.setItem("token", res.data.token);

      } catch (err) {
        this.erro = "Erro no login";
        this.sucesso = "";
      }
    },

    async buscarCep() {
  try {
    const res = await axios.get(`http://localhost:3000/cep/${this.cep}`);
    this.endereco = res.data;
  } catch (err) {
    this.erro = "Erro ao buscar CEP";
    this.sucesso = "";
  }
},
  }
};
</script>