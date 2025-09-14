document.addEventListener('DOMContentLoaded', function() {
    // Lógica para adicionar e remover itens de Estratégia
    const addStrategyBtn = document.getElementById('add-strategy-item-btn');
    const strategyContainer = document.getElementById('strategy-items-container');
    const strategyTemplate = document.getElementById('strategy-item-template');

    addStrategyBtn.addEventListener('click', () => {
        const clone = strategyTemplate.content.cloneNode(true);
        strategyContainer.appendChild(clone);
        updateCriticality(strategyContainer.lastElementChild);
    });

    strategyContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-strategy-item-btn')) {
            e.target.closest('.strategy-item').remove();
        }
    });

    strategyContainer.addEventListener('input', (e) => {
        if (e.target.classList.contains('strategy-probability') || e.target.classList.contains('strategy-impact')) {
            updateCriticality(e.target.closest('.strategy-item'));
        }
    });

    function updateCriticality(item) {
        const probability = item.querySelector('.strategy-probability').value;
        const impact = item.querySelector('.strategy-impact').value;
        const criticalityField = item.querySelector('.strategy-criticality');
        criticalityField.value = probability * impact;
    }

    // Lógica da Matriz de Materialidade
    const addMaterialityBtn = document.getElementById('add-materiality-topic-btn');
    const materialityChart = document.getElementById('materiality-matrix-chart');
    const topicsList = document.getElementById('materiality-topics-list');
    let materialTopics = [];

    addMaterialityBtn.addEventListener('click', () => {
        const nameInput = document.getElementById('materiality-topic-name');
        const impact = document.getElementById('materiality-impact-rating').value;
        const stakeholder = document.getElementById('materiality-stakeholder-rating').value;

        if (nameInput.value.trim() === '') {
            alert('Por favor, insira um nome para o tema.');
            return;
        }

        const topic = { name: nameInput.value, impact, stakeholder, id: Date.now() };
        materialTopics.push(topic);
        nameInput.value = '';
        renderMaterialityMatrix();
    });

    function renderMaterialityMatrix() {
        // Limpa a matriz e a lista
        materialityChart.innerHTML = '<div id="matrix-y-axis-label">Importância para Stakeholders</div><div id="matrix-x-axis-label">Impacto nos Negócios</div>';
        topicsList.innerHTML = '';

        materialTopics.forEach((topic, index) => {
            // Adiciona ponto ao gráfico
            const point = document.createElement('div');
            point.className = 'matrix-point';
            point.style.left = `${(topic.impact / 5) * 100}%`;
            point.style.bottom = `${(topic.stakeholder / 5) * 100}%`;
            point.innerHTML = `${index + 1}<span class="tooltiptext">${topic.name}</span>`;
            materialityChart.appendChild(point);

            // Adiciona item à lista
            const listItem = document.createElement('li');
            listItem.className = 'list-group-item';
            listItem.textContent = `${index + 1}. ${topic.name} (Impacto: ${topic.impact}, Stakeholders: ${topic.stakeholder})`;
            topicsList.appendChild(listItem);
        });
    }

    // Sliders da Matriz de Materialidade
    document.getElementById('materiality-impact-rating').addEventListener('input', e => {
        document.getElementById('materiality-impact-value').textContent = e.target.value;
    });
    document.getElementById('materiality-stakeholder-rating').addEventListener('input', e => {
        document.getElementById('materiality-stakeholder-value').textContent = e.target.value;
    });

    // Geração do Relatório Final (simplificado para o exemplo)
    const generateBtn = document.getElementById('generate-report-btn');
    generateBtn.addEventListener('click', () => {
        // Aqui entraria a lógica completa para coletar todos os dados de todos os campos
        // Por enquanto, vamos apenas mostrar um resumo
        const reportContent = document.getElementById('report-content');
        reportContent.innerHTML = '<h4>Relatório em Construção</h4><p>A lógica de coleta de todos os campos seria implementada aqui.</p>';
        document.getElementById('report-output').classList.remove('d-none');
    });
});