import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';
const resultData=[
  {
    "id": "STU101",
    "name": "Rafsan Ahmed",
    "physics": 85,
    "chemistry": 78,
    "math": 92
  },
  {
    "id": "STU102",
    "name": "Nusrat Jahan",
    "physics": 74,
    "chemistry": 81,
    "math": 88
  },
  {
    "id": "STU103",
    "name": "Tanvir Hasan",
    "physics": 90,
    "chemistry": 84,
    "math": 79
  },
  {
    "id": "STU104",
    "name": "Mehedi Rahman",
    "physics": 67,
    "chemistry": 72,
    "math": 80
  },
  {
    "id": "STU105",
    "name": "Shamima Akter",
    "physics": 88,
    "chemistry": 91,
    "math": 95
  },
  {
    "id": "STU106",
    "name": "Arif Chowdhury",
    "physics": 76,
    "chemistry": 69,
    "math": 82
  },
  {
    "id": "STU107",
    "name": "Farzana Karim",
    "physics": 93,
    "chemistry": 87,
    "math": 90
  }
]

const ResultsChart = () => {
    return (
        <div>
            <LineChart width={800} height={500} data={resultData}>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis></YAxis>
                <Line dataKey={'math'}></Line>
                <Line dataKey={'physics'} stroke='red'></Line>
                <Line dataKey={'chemistry'} stroke='green'></Line>
            </LineChart>
        </div>
    );
};

export default ResultsChart;