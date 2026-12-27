pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t inventory-api .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f inventory-container || true

                    docker run -d \
                      --name inventory-container \
                      --restart unless-stopped \
                      -p 3000:3000 \
                      inventory-api
                '''
            }
        }
    }

    post {
        success {
            echo 'Application deployed successfully'
        }

        failure {
            echo 'Pipeline failed. Deployment blocked.'
        }
    }
}