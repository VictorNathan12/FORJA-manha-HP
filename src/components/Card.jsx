import styles from './card.module.css'

export const Card = ({name, image, house}) => {
    return(
        <div className={styles.cardBackground}>
          {image ?  <img className={styles.cardImage} src={image} alt={name}/> : "NÃO POSSUI IMAGEM!"}
            <h2 className={styles.cardName}>{name}</h2>
            {house.length > 0 ? <p className={styles.cardHouse}>{house}</p> : <p className={styles.noHouse}>Não faz parte de uma casa.</p>}
        </div>
    )
}