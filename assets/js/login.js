// Captura o formulário e os campos da tela
const form = document.querySelector('form');
const emailInput = document.querySelector('input[type="email"]');
const passwordInput = document.querySelector('input[type="password"]');

form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Impede a página de recarregar

    const email = emailInput.value;
    const password = passwordInput.value;

    try {
        // Envia os dados para a rota de login que liberamos no seu Node.js
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            // Se o Supabase rejeitar (ex: senha errada), joga o erro na tela
            throw new Error(data.mensagem || 'Erro ao realizar login.');
        }

        // SE DEU CERTO:
        alert('Login efetuado com sucesso!');
        
        // Salva o token de sessão gerado pelo Supabase no navegador
        localStorage.setItem('token', data.token);

        // Redireciona o usuário para a página de produtos
        window.location.href = 'produtos.html';

    } catch (error) {
        alert(error.message);
        console.error(error);
        <script src="assets/js/login.js"></script>
    }
});