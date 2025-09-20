// ==================== SELECIONA O FORMULÁRIO ====================
const form = document.getElementById('contact-form');

// ==================== URL DO SEU SHEET MONKEY ====================
const SHEET_MONKEY_URL = 'https://api.sheetmonkey.io/form/vUN4gEXCHmtobwpgtPp8d9';

// ==================== FUNÇÃO DE ENVIO ====================
form.addEventListener('submit', async (e) => {
  e.preventDefault(); // impede recarregar a página

  // Pega os dados do formulário
  const data = {
    nome: form.nome.value,
    cidade: form.cidade.value,
    email: form.email.value,
    telefone: form.telefone.value,
    plano: form.plano.value
  };

  try {
    // Envia os dados para o Sheet Monkey
    const response = await fetch(SHEET_MONKEY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      alert('Formulário enviado com sucesso! Obrigado.');
      form.reset(); // limpa o formulário
    } else {
      const errorData = await response.json();
      alert('Erro ao enviar formulário: ' + (errorData.message || 'Tente novamente.'));
    }
  } catch (err) {
    console.error('Erro ao enviar formulário:', err);
    alert('Ocorreu um erro ao enviar. Tente novamente mais tarde.');
  }
});
