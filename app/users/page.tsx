import axios from 'axios';

export default async function Users(){
    const response = await axios.get('http://localhost:6011/temp-api');
    const data = response.data;

    return(
        <div>
            {data.message}
        </div>
    )
}