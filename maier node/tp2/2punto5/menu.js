function menu() {
    return `
    <style>
        .menu {
            background: #6b3a0b;
            padding: 15px;
            text-align: center;
            border-bottom: 3px solid #4e73df;
        }

        .menu a {
            color: #ddd;
            text-decoration: none;
            margin: 0 15px;
            font-size: 18px;
            font-weight: bold;
            padding: 8px 12px;
            border-radius: 5px;
            transition: 0.3s;
        }

        .menu a:hover {
            background-color: #eb9635;
            color: white;
        }
    </style>

    <div class="menu">
        <a href="/">Inicio</a>
        <a href="/pagina1">Página 1</a>
        <a href="/pagina2">Página 2</a>
        <a href="/pagina3">Página 3</a>
        <a href="/pagina4">Página 4</a>
        <a href="/pagina5">Página 5</a>
    </div>
    `;
}

module.exports = { menu };