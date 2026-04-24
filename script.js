class DeveloperProfile {
    constructor(name, role, skills) {
        this.name = name;
        this.role = role;
        this.skills = skills;
    }

    getMagicMessage() {
        return `Greetings! I am ${this.name}, a specialized ${this.role} proficient in ${this.skills.join(", ")}.`;
    }

    updateCardText(elementId) {
        $(`#${elementId} p`).text("Core Competencies: " + this.skills.join(" | "));
    }
}

// --- Configuration ---
const apiKey = "470e568ae33a5fe8a3fb1c3aa332e82d";
const city = "Karachi";

function fetchWeather() {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    $.ajax({
        url: url,
        method: "GET",
        success: function(data) {
            const temp = Math.round(data.main.temp);
            const condition = data.weather[0].main;
            $('#weather-info').html(`📍 ${city}: ${temp}°C | ${condition}`);
        },
        error: function(xhr) {
            // Professional error handling
            if(xhr.status === 401) {
                $('#weather-info').text("System: Authenticating API Key...");
            } else {
                $('#weather-info').text("Weather update currently unavailable.");
            }
        }
    });
}

$(document).ready(function() {
    fetchWeather();

    let currentTheme = 'light';

    $('#themeToggle').click(function() {
        if (currentTheme === 'light') {
            $('body').attr('data-theme', 'dark');
            $(this).html("☀️ <span>Light Mode</span>");
            currentTheme = 'dark';
        } else {
            $('body').removeAttr('data-theme');
            $(this).html("🌙 <span>Dark Mode</span>");
            currentTheme = 'light';
        }
    });

    const myProfile = new DeveloperProfile(
        "Sahira Bibi", 
        "Full-Stack Developer", 
        ["HTML5", "CSS3", "Python", "jQuery"]
    );

    $('#magicBtn').click(function() {
        // Fetching Professional Quotes
        $.ajax({
            url: "https://type.fit/api/quotes",
            method: "GET",
            success: function(response) {
                const quotes = JSON.parse(response);
                const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
                $('#quoteText').fadeOut(200, function() {
                    $(this).text(`"${randomQuote.text}" — ${randomQuote.author || "Anonymous"}`).fadeIn(200);
                });
            },
            error: function() {
                $('#quoteText').text("Inspiration is everywhere, even without an internet connection.");
            }
        });

        $('#myCard').css({
            'background': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'color': 'white',
            'transition': 'all 0.8s ease'
        });

        myProfile.updateCardText('myCard');
        $(this).text("Profile Synchronized ✨");
    });
});