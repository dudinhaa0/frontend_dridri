const form = document.getElementById('cadastroForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Impede a página de atualizar

    const email = emailInput.value;
    const password = passwordInput.value;

    // O Supabase exige senhas com no mínimo 6 caracteres por padrão
    if (password.length < 6) {
        alert('A senha deve ter pelo menos 6 caracteres!');
        return;
    }

    try {
        // Dispara a requisição para a rota de cadastro correta da sua API (/api/auth/cadastro)
        const response = await fetch('http://localhost:3000/api/auth/cadastro', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            // Caso o Supabase retorne um erro (ex: e-mail já cadastrado)
            throw new Error(data.mensagem || 'Erro ao realizar cadastro.');
        }

        // SE DEU CERTO:
        alert('Conta criada com sucesso! Você já pode fazer login.');
        
        // Redireciona o usuário direto para a tela de login
        window.location.href = 'login.html';

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
});