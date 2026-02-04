import 'dotenv/config';
import app from './src/app.js';

const Port = process.env.PORT || 3000;
app.listen(Port, () => {
    console.log(`User management server is running on port ${Port}`);
});