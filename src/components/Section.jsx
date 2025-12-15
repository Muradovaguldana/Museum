function Section({data}) {
    const{title,paragraph,imageUrl} =data;

    return(
        <section>
            <div className="container">
                <h1>{title}</h1>
                <p>{paragraph}</p>
                <button>More</button>
            </div>
            <div className="image">
              <img src={imageUrl} alt="image" />
            </div>
        </section>
    )
}
export default Section;
