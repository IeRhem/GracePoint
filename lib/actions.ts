import pptxgen from "pptxgenjs";
import { SermonSchema } from "./parser";

export function createPresentation(sermon: SermonSchema) {
    const { date, title, subtitle, scripture, sections, prayer } = sermon;

    const COLORS = {
        GREEN_BG: "00CC00",
        BROWN_BOX: "7B2317",
        YELLOW_TEXT: "FFFF00",
        WHITE_TEXT: "FFFFFF"
    };

    
    let pptx = new pptxgen();

    pptx.layout = "LAYOUT_16x9";

    pptx.theme = {
        headFontFace: "Arial",
        bodyFontFace: "Calibri",
    }

    pptx.defineSlideMaster({
        title: "GREEN_BG",
        background: { color: COLORS.GREEN_BG}
    });

    // Helper Function
    const createSlide = (header: string, content: string) => {
        let slide = pptx.addSlide({ masterName: "GREEN_BG"});

        slide.addText(
            [
                { text: `${header}\n`.toUpperCase(), options: {fontSize: 20, color: COLORS.YELLOW_TEXT, bold: true, align: "center"} },
                { text: content, options: { fontSize: 30, color: COLORS.WHITE_TEXT, align: "center", bold: true } }   
            ],
            {
                x: 0,
                y: 3.5,
                w: "100%",
                h: 2,
                fill: { color: COLORS.BROWN_BOX },
                autoFit: true,
                margin: 10,
            }
        )
    }


    // CREATE TITLE SLIDE
    createSlide("MESSAGE TOPIC:", `${title}\n${subtitle}`);

    // SCRIPTURES
    // scripture.forEach(scripture => {
    //     scripture.verses.forEach((verse) => {
    //         createSlide(scripture.reference, verse);
    //     });
    // });

    // CREATE CONTENT SLIDES
    sections.forEach(section => {
        if (section.points && section.points.length > 0) {
            section.points.forEach((point, index) => {
                createSlide(section.header, `${index + 1}. ${point}`);
            });
        } else if (section.body && section.body.length > 0) {
            section.body.forEach(text => {
                createSlide(section.header, text)
            })
        }
    });

    // CREATE PRAYER SLIDES
    // prayer.forEach(prayer => {
    //     if (prayer.points && prayer.points.length > 0) {
    //         prayer.points.forEach((point, index) => {
    //             createSlide(prayer.header, `${index + 1}. ${point}`);
    //         });
    //     } else if (prayer.body && prayer.body.length > 0) {
    //         prayer.body.forEach(text => {
    //             createSlide(prayer.header, text);
    //         });
    //     }
    // });

    pptx.writeFile({ fileName: `${title}.pptx` });
}

export function plainSermon(sermon: SermonSchema) {
    const { date, title, subtitle, scripture, sections, prayer } = sermon;

    let note = `${date}\n\n`;
    note += `${title}\n`;
    note += `${subtitle}\n\n`;
    
    scripture.forEach(scripture => {
        scripture.verses.forEach(verse => {
            note += `${scripture.reference}\n`
            note += `${verse}\n\n`
        })
    })

    sections.forEach(section => {
        if (section.points && section.points.length > 0) {
            section.points.forEach((point, index) => {
                note += `${section.header}\n`;
                note += `${index + 1}. ${point}\n\n`;
            });
        } else if (section.body && section.body.length > 0) {
            note += `${section.header}\n`;
            note += `${section.body}\n\n`;
        }
    });

    prayer.forEach(prayer => {
        if (prayer.points && prayer.points.length > 0) {
            note += `${prayer.header}\n\n`;

            prayer.points.forEach((point, index) => {
                note += `${index + 1}. ${point}\n\n`;
            });
        } else if (prayer.body && prayer.body.length > 0) {
            note += `${prayer.header}\n\n`
            note += `${prayer.body}`
        }
    })

    return note;
}