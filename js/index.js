document.addEventListener('DOMContentLoaded', () => {
    const profileLinks = document.querySelectorAll('.profile-link');

    profileLinks.forEach(link => {
        link.addEventListener('click', () => {
            const nome = link.dataset.name;
            const imagem = link.dataset.image;

            if (nome) {
                localStorage.setItem('perfilAtivoNome', nome);
            }

            if (imagem) {
                localStorage.setItem('perfilAtivoImagem', imagem);
            }
        });
    });
});