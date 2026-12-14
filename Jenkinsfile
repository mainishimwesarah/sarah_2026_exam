pipeline {
    agent any

    stages {
        stage('Automated Testing') {
            steps {
                sh 'npm install'
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t msarahm/sarah_2026_exam:v2 .'
            }
        }
    }
}
