# Controle de Pendências

Sistema simples para acompanhar atividades de uma operação: o que precisa ser feito, quem é o responsável, qual é o prazo e em que status está.

Estou aprendendo programação e construí este projeto para sair da planilha solta e entender, na prática, como um sistema de controle funciona.

## O que ele faz

- Adiciona atividade com responsável, prazo e status
- Mostra totais de concluído, em andamento, pendente e atrasado
- Marca como atrasado sozinho quando o prazo passa
- Busca por atividade ou responsável
- Filtra por status
- Exclui atividade
- Salva os dados no navegador, sem perder ao fechar a página

## Tecnologias

- HTML para a estrutura da página
- CSS para a aparência
- JavaScript para o funcionamento
- localStorage para guardar os dados no navegador

## Como abrir

Baixe os arquivos e abra o `index.html` no navegador. Não precisa instalar nada.

## Próximos passos

- Editar uma atividade já cadastrada
- Login de usuário
- Banco de dados com SQL, para várias pessoas usarem ao mesmo tempo
- Back-end em Python
- Alertas de prazo vencendo
- Exportar para planilha
