pipeline {
    agent any

    stages {
        stage('Build Docker Image') {
            steps {
                sh 'docker build -t msarahm/sarah_2026_exam:v2 .'
            }
        }
    }
}
