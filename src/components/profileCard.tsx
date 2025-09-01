interface profileCardprops {
    key: number;
    imageUrl: string;
    name: string; 
    title: string;
    github: string;
    }

    function profileCard({name, title, imageUrl, github}: profileCardprops){
        return (
            <div className="Card">
                <img src={imageUrl} alt={`Foto de ${name}`} className="card-img" />
                <h2>{name}</h2>

                <h3>

                <a href={github} target="_blank" rel="noopener noreferrer">GitHub
                </a>
                
                </h3>

                <p>{title}</p>
            </div>
        );

    }

    export default profileCard;