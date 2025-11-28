$(document).ready(function(){
    const countries = [
        { name: "Canada", code: "ca" }, { name: "Mexico", code: "mx" }, { name: "USA", code: "us" },
        { name: "Australia", code: "au" }, { name: "IR Iran", code: "ir" }, { name: "Japan", code: "jp" },
        { name: "Jordan", code: "jo" }, { name: "Korea Republic", code: "kr" }, { name: "Qatar", code: "qa" },
        { name: "Saudi Arabia", code: "sa" }, { name: "Uzbekistan", code: "uz" }, { name: "Algeria", code: "dz" },
        { name: "Cabo Verde", code: "cv" }, { name: "Côte d'Ivoire", code: "ci" }, { name: "Egypt", code: "eg" },
        { name: "Ghana", code: "gh" }, { name: "Morocco", code: "ma" }, { name: "Senegal", code: "sn" },
        { name: "South Africa", code: "za" }, { name: "Tunisia", code: "tn" }, { name: "Congo DR", code: "cd" },
        { name: "Costa Rica", code: "cr" }, { name: "Curaçao", code: "cw" }, { name: "Haiti", code: "ht" },
        { name: "Honduras", code: "hn" }, { name: "Panama", code: "pa" }, { name: "Argentina", code: "ar" },
        { name: "Brazil", code: "br" }, { name: "Colombia", code: "co" }, { name: "Ecuador", code: "ec" },
        { name: "Paraguay", code: "py" }, { name: "Uruguay", code: "uy" }, { name: "Venezuela", code: "ve" },
        { name: "New Zealand", code: "nz" }, { name: "Austria", code: "at" }, { name: "Belgium", code: "be" },
        { name: "Croatia", code: "hr" }, { name: "Denmark", code: "dk" }, { name: "England", code: "gb-eng" },
        { name: "France", code: "fr" }, { name: "Germany", code: "de" }, { name: "Greece", code: "gr" },
        { name: "Italy", code: "it" }, { name: "Netherlands", code: "nl" }, { name: "Norway", code: "no" },
        { name: "Portugal", code: "pt" }, { name: "Serbia", code: "rs" }, { name: "Spain", code: "es" },
        { name: "Switzerland", code: "ch" }, { name: "Türkiye", code: "tr" }
    ];

    const slider = $('.slider');
    // Duplicate countries to make the spinning effect smoother
    const duplicatedCountries = [...countries, ...countries, ...countries];

    duplicatedCountries.forEach(country => {
        const slide = `<div><img src="https://flagcdn.com/w160/${country.code}.png" alt="${country.name}"></div>`;
        slider.append(slide);
    });

    slider.slick({
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: false,
        autoplaySpeed: 100,
        arrows: false,
        centerMode: true,
        infinite: true,
        cssEase: 'ease-in-out',
    });

    $('#spin-button').on('click', function() {
        const totalSlides = slider.slick('getSlick').slideCount;
        const randomIndex = Math.floor(Math.random() * countries.length);
        const targetSlide = randomIndex + countries.length; // Target a slide in the second set of countries

        slider.slick('slickSetOption', 'speed', 10000);
        slider.slick('slickGoTo', targetSlide, false);
        
        setTimeout(() => {
            const country = countries[randomIndex];
            alert("You have won " + country.name + "!");
            slider.slick('slickSetOption', 'speed', 300);
        }, 10000);
    });
});
