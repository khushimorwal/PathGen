// A learning path is a big goal, like "MERN Stack".
// Its topics are written in the order in which they should be learned.
// keywords are the words we look for in the user's query (always lowercase).
const learningPaths = [
    {
        name: 'MERN Stack',
        keywords: ['mern', 'full stack', 'fullstack', 'web development', 'web developer'],
        topics: [
            'HTML',
            'CSS',
            'JavaScript',
            'React',
            'Node.js',
            'Express.js',
            'MongoDB',
            'Authentication',
            'Deployment'
        ]
    },
    {
        name: 'Data Science',
        keywords: ['data science', 'data scientist'],
        topics: [
            'Python',
            'Statistics',
            'SQL',
            'NumPy and Pandas',
            'Data Visualization',
            'Machine Learning',
            'Deep Learning'
        ]
    },
    {
        name: 'Data Analysis',
        keywords: ['data analysis', 'data analyst', 'data analytics'],
        topics: [
            'Excel',
            'Statistics',
            'SQL',
            'Python',
            'NumPy and Pandas',
            'Data Visualization',
            'Power BI'
        ]
    },
    {
        name: 'AWS',
        keywords: ['aws', 'amazon web services', 'cloud computing'],
        topics: [
            'AWS Basics',
            'AWS IAM',
            'AWS EC2',
            'AWS S3',
            'AWS VPC',
            'AWS Databases',
            'AWS Lambda',
            'AWS Architecture'
        ]
    },
    {
        name: 'Agentic AI',
        keywords: ['agentic ai', 'agentic', 'ai agent', 'ai agents'],
        topics: [
            'Python',
            'LLM Basics',
            'Prompt Engineering',
            'RAG',
            'AI Agents',
            'Agent Frameworks',
            'Agent Safety'
        ]
    }
];

// Keywords for single topics, used when the user wants to learn only one thing
const topicKeywords = {
    // findTopics.js changes "c++" to "cpp" before comparing
    'C Language': ['c', 'c language', 'c programming'],
    'C++': ['cpp'],
    'HTML': ['html', 'html5'],
    'CSS': ['css', 'css3', 'flexbox'],
    'JavaScript': ['javascript', 'java script', 'js'],
    'React': ['react', 'reactjs'],
    'Node.js': ['node', 'nodejs'],
    'Express.js': ['express', 'expressjs'],
    'MongoDB': ['mongodb', 'mongo', 'mongoose'],
    'Authentication': ['authentication', 'jwt'],
    'Deployment': ['deployment', 'deploy', 'git', 'github'],
    'Python': ['python'],
    'Statistics': ['statistics', 'stats'],
    'SQL': ['sql', 'postgresql'],
    'NumPy and Pandas': ['numpy', 'pandas'],
    'Data Visualization': ['data visualization', 'data visualisation', 'matplotlib', 'seaborn'],
    'Machine Learning': ['machine learning', 'scikit learn'],
    'Deep Learning': ['deep learning', 'neural network', 'neural networks', 'pytorch', 'tensorflow'],
    'Excel': ['excel'],
    'Power BI': ['power bi', 'powerbi'],
    'AWS Basics': ['aws basics'],
    'AWS IAM': ['aws iam', 'iam'],
    'AWS EC2': ['aws ec2', 'ec2'],
    'AWS S3': ['aws s3', 's3'],
    'AWS VPC': ['aws vpc', 'vpc'],
    'AWS Databases': ['aws databases', 'dynamodb', 'aws rds', 'rds'],
    'AWS Lambda': ['aws lambda', 'lambda'],
    'AWS Architecture': ['aws architecture'],
    'LLM Basics': ['llm', 'llms', 'large language model', 'large language models'],
    'Prompt Engineering': ['prompt engineering'],
    'RAG': ['rag', 'retrieval augmented generation'],
    'AI Agents': ['ai agents basics'],
    'Agent Frameworks': ['langgraph', 'crewai', 'mcp'],
    'Agent Safety': ['agent safety']
};

module.exports = { learningPaths, topicKeywords };
