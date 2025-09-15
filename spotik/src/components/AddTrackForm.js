import { useState } from "react";
import './AddTrackForm.css';

function AddTrackForm({ onAddTrack}){
    // Создадим состояние для каждого поля формы
    const [title, setTitle] = useState('');
    const [artist, setArtist] = useState ('');
    const [album, setAlbum] = useState ('');
    const [duration, setDuration] = useState ('');


    // Обработчик отправки формы
    function handleSubmit(e) {
        e.preventDefault(); // Предотвращение загрузки страницы

        // Создаём новый трек
        const newTrack = {
            id: Date.now(), //Простой способ получить случайный id
            title,
            artist,
            album,
            duration
        };

        onAddTrack(newTrack);

        // Очищаем поля форм
        setArtist('');
        setTitle('');
        setAlbum('');
        setDuration('');
    }

    return(
        <form className="add-track-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Название трека"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Название трека"
                value={title}
                onChange={(e) => setArtist(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Название трека"
                value={title}
                onChange={(e) => setAlbum(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Название трека"
                value={title}
                onChange={(e) => setDuration(e.target.value)}
                required
            />
            <button type="submit">Добавить трек</button>
        </form>
    );
}

export default AddTrackForm;