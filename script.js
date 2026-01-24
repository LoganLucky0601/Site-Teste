const exerciseData = {
    'peitoral': [
        {
            group: 'Peitoral Superior',
            name: 'Supino Inclinado com Halteres',
            type: 'Composto',
            equipment: 'Banco inclinável, Halteres',
            variation: 'Supino Inclinado na Máquina ou com Barra',
            notes: 'Foco na porção superior do peitoral. Manter os cotovelos em um ângulo de 45-60 graus em relação ao tronco.'
        },
        {
            group: 'Peitoral Médio',
            name: 'Supino Reto com Barra',
            type: 'Composto',
            equipment: 'Banco reto, Barra',
            variation: 'Supino Reto com Halteres ou na Máquina',
            notes: 'Exercício fundamental para o desenvolvimento geral do peitoral.'
        },
        {
            group: 'Peitoral Inferior',
            name: 'Crucifixo Declinado',
            type: 'Isolado',
            equipment: 'Banco declinável, Halteres',
            variation: 'Crucifixo no CrossOver (polia baixa)',
            notes: 'Isola a porção inferior do peitoral, promovendo definição.'
        }
    ],
    'costas': [
        {
            group: 'Latíssimo do Dorso',
            name: 'Puxada Frontal (Pulley)',
            type: 'Composto',
            equipment: 'Máquina de pulley, Barra',
            variation: 'Barra Fixa (pull-up)',
            notes: 'Excelente para a largura das costas. Manter a postura ereta e contrair as escápulas.'
        },
        {
            group: 'Rombóides e Trapézio',
            name: 'Remada Curvada com Barra',
            type: 'Composto',
            equipment: 'Barra',
            variation: 'Remada com Halteres (Serrote) ou na Máquina',
            notes: 'Fortalece o meio das costas. Manter a coluna neutra para evitar lesões.'
        },
        {
            group: 'Latíssimo do Dorso (Unilateral)',
            name: 'Remada Unilateral com Halter (Serrote)',
            type: 'Composto',
            equipment: 'Halter, Banco',
            variation: 'Remada na polia baixa com pegador unilateral',
            notes: 'Permite maior amplitude de movimento e foco em cada lado das costas.'
        },
        {
            group: 'Miolo das Costas e Rombóides',
            name: 'Remada Cavalinho',
            type: 'Composto',
            equipment: 'Máquina de Remada Cavalinho ou Barra com pegador V',
            variation: 'Remada T com Barra',
            notes: 'Ótimo para adicionar espessura ao meio das costas.'
        },
        {
            group: 'Trapézio Superior',
            name: 'Encolhimento com Halteres',
            type: 'Isolado',
            equipment: 'Halteres',
            variation: 'Encolhimento com Barra ou na Máquina Smith',
            notes: 'Focar em elevar os ombros verticalmente, sem girá-los.'
        },
        {
            group: 'Costas (Geral) e Lombar',
            name: 'Levantamento Terra',
            type: 'Composto',
            equipment: 'Barra',
            variation: 'Sumo Deadlift (foco maior em pernas e glúteos)',
            notes: 'Exercício completo que trabalha quase todos os músculos do corpo. A forma correta é essencial para evitar lesões.'
        }
    ],
    // Outros grupos musculares serão adicionados aqui
    'ombros': [
        {
            group: 'Deltóide Lateral',
            name: 'Elevação Lateral com Halteres',
            type: 'Isolado',
            equipment: 'Halteres',
            variation: 'Elevação Lateral na Polia Baixa ou na Máquina',
            notes: 'Foco na cabeça lateral do deltóide, fundamental para a largura dos ombros. Evitar o uso de impulso.'
        },
        {
            group: 'Deltóide Anterior',
            name: 'Desenvolvimento com Halteres (Arnold Press)',
            type: 'Composto',
            equipment: 'Banco com encosto, Halteres',
            variation: 'Desenvolvimento Militar com Barra ou na Máquina',
            notes: 'Trabalha as três cabeças do deltóide, com ênfase na anterior. Requer controle para evitar lesões.'
        },
        {
            group: 'Deltóide Posterior',
            name: 'Crucifixo Invertido com Halteres (Bent-Over Raise)',
            type: 'Isolado',
            equipment: 'Banco, Halteres',
            variation: 'Crucifixo Invertido na Máquina (Peck Deck) ou na Polia',
            notes: 'Essencial para a saúde e aparência completa dos ombros. Manter a coluna neutra.'
        }
    ],
    'pernas': [
        {
            group: 'Quadríceps',
            name: 'Agachamento Livre com Barra',
            type: 'Composto',
            equipment: 'Barra, Suporte de agachamento',
            variation: 'Agachamento na Máquina (Hack ou Smith), Agachamento com Halteres',
            notes: 'Considerado o rei dos exercícios para pernas. Trabalha quadríceps, glúteos e isquiotibiais.'
        },
        {
            group: 'Quadríceps (Isolado)',
            name: 'Cadeira Extensora',
            type: 'Isolado',
            equipment: 'Máquina (Cadeira Extensora)',
            variation: 'Não há uma variação direta, mas pode ser combinado com agachamentos unilaterais.',
            notes: 'Excelente para isolar e pré-fatigar o quadríceps. Cuidado com a carga para não lesionar os joelhos.'
        },
        {
            group: 'Isquiotibiais',
            name: 'Levantamento Terra Romeno',
            type: 'Composto',
            equipment: 'Barra ou Halteres',
            variation: 'Stiff com Barra ou Halteres',
            notes: 'Foco na porção posterior da coxa e glúteos. Manter a coluna neutra é crucial.'
        },
        {
            group: 'Isquiotibiais (Isolado)',
            name: 'Mesa Flexora',
            type: 'Isolado',
            equipment: 'Máquina (Mesa Flexora)',
            variation: 'Cadeira Flexora (sentado)',
            notes: 'Isola os isquiotibiais. Realizar o movimento de forma controlada.'
        },
        {
            group: 'Glúteos',
            name: 'Elevação Pélvica (Hip Thrust)',
            type: 'Composto',
            equipment: 'Barra, Banco',
            variation: 'Elevação Pélvica com Halter ou na Máquina',
            notes: 'Excelente para o desenvolvimento dos glúteos. Contrair bem o músculo no topo do movimento.'
        },
        {
            group: 'Panturrilhas',
            name: 'Elevação de Panturrilha em Pé (Gêmeos)',
            type: 'Isolado',
            equipment: 'Máquina específica ou degrau com Halteres',
            variation: 'Elevação de Panturrilha Sentado (Sóleo)',
            notes: 'Trabalha o gastrocnêmio. É importante alongar bem o músculo em cada repetição.'
        }
    ],
    'bracos': [
        {
            group: 'Bíceps (Cabeça Longa e Curta)',
            name: 'Rosca Direta com Barra',
            type: 'Isolado',
            equipment: 'Barra',
            variation: 'Rosca com Halteres ou na Polia',
            notes: 'Exercício clássico para o desenvolvimento geral do bíceps.'
        },
        {
            group: 'Bíceps (Cabeça Curta)',
            name: 'Rosca Scott com Barra W',
            type: 'Isolado',
            equipment: 'Banco Scott, Barra W',
            variation: 'Rosca Scott com Halteres ou na Máquina',
            notes: 'Isola o bíceps, especialmente a cabeça curta, promovendo um pico no músculo.'
        },
        {
            group: 'Braquial e Bíceps',
            name: 'Rosca Martelo',
            type: 'Isolado',
            equipment: 'Halteres',
            variation: 'Rosca Martelo na Polia com Corda',
            notes: 'Trabalha o músculo braquial, que fica sob o bíceps, contribuindo para o volume do braço.'
        },
        {
            group: 'Tríceps (Cabeça Longa)',
            name: 'Tríceps Francês com Halter',
            type: 'Isolado',
            equipment: 'Banco, Halter',
            variation: 'Tríceps Francês com Barra ou na Polia',
            notes: 'Foco na cabeça longa do tríceps, essencial para o volume do músculo.'
        },
        {
            group: 'Tríceps (Cabeça Lateral e Medial)',
            name: 'Mergulho no Banco',
            type: 'Composto',
            equipment: 'Banco',
            variation: 'Mergulho nas Barras Paralelas (para avançados)',
            notes: 'Excelente exercício com peso corporal. Pode-se adicionar carga no colo para aumentar a intensidade.'
        },
        {
            group: 'Antebraço',
            name: 'Rosca de Punho',
            type: 'Isolado',
            equipment: 'Barra ou Halteres, Banco',
            variation: 'Rosca de Punho na Polia',
            notes: 'Fortalece os flexores do punho, importante para a pegada em outros exercícios.'
        }
    ]
};

function updateExerciseTable(muscleGroup) {
    const tableBody = document.querySelector('#exercise-table tbody');
    const title = document.getElementById('muscle-group-title');

    tableBody.innerHTML = ''; // Limpa a tabela

    const exercises = exerciseData[muscleGroup];
    if (exercises) {
        title.textContent = `Exercícios para ${muscleGroup.charAt(0).toUpperCase() + muscleGroup.slice(1)}`;
        exercises.forEach(exercise => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${exercise.group}</td>
                <td>${exercise.name}</td>
                <td>${exercise.type}</td>
                <td>${exercise.equipment}</td>
                <td>${exercise.variation}</td>
                <td>${exercise.notes}</td>
            `;
            tableBody.appendChild(row);
        });
    } else {
        tableBody.innerHTML = '<tr><td colspan="6">Selecione um grupo muscular para ver os exercícios.</td></tr>';
        title.textContent = 'Selecione um grupo muscular';
    }
}

// Event listeners para os botões de filtro
document.addEventListener('DOMContentLoaded', () => {
    updateExerciseTable(null); // Inicializa a tabela vazia

    const muscleButtons = document.querySelectorAll('.muscle-btn');
    muscleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const muscleGroup = button.dataset.muscle;
            updateExerciseTable(muscleGroup);
        });
    });
});
