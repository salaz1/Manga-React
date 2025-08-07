import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Регистрируем необходимые компоненты ChartJS
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ActivityChart() {
  // Данные для графика (можно получать из API или хранилища)
  const activityData = {
    labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    datasets: [
      {
        label: 'Главы прочитано',
        data: [8, 5, 6, 9, 4, 12, 7],
        backgroundColor: '#4361ee',
        borderRadius: 4,
        hoverBackgroundColor: '#3a56d4',
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.parsed.y} глав`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 2
        }
      }
    }
  };

  return (
    <div className="activity-chart-container">
      <h3>Ваша активность за неделю</h3>
      <div className="chart-wrapper">
        <Bar data={activityData} options={options} />
      </div>
      <div className="chart-stats">
        <div className="stat-item">
          <span className="stat-value">51</span>
          <span className="stat-label">Всего глав</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">7.3</span>
          <span className="stat-label">В среднем</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">Сб</span>
          <span className="stat-label">Рекорд</span>
        </div>
      </div>
    </div>
  );
}

export default ActivityChart;