pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
                echo 'Source code downloaded successfully'
            }
        }

        stage('Build') {
            steps {
                bat 'npm ci'
                echo 'Build completed successfully'
            }
        }

        stage('Test') {
            steps {
                bat 'npm test'
                echo 'Tests completed successfully'
            }
        }

        stage('Deploy') {
            steps {
                bat 'docker build -t jenkins-cicd-project:latest .'
                bat '''
                    docker rm -f jenkins-cicd-app >NUL 2>&1
                    docker run -d --name jenkins-cicd-app -p 3001:3000 jenkins-cicd-project:latest
                '''
                echo 'Deployment completed successfully'
            }
        }
    }
}