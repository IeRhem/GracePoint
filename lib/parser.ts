export interface Scripture {
  reference: string;
  verses: string[];
}

export interface ContentSection {
  type: "content";
  header: string;
  body?: string[];
  points: string[];
}

export interface PrayerSection {
  type: "prayer";
  header: string;
  body?: string[]; 
  points: string[];
}
export interface SermonSchema {
  date: string;
  title: string;
  subtitle: string;
  scripture: Scripture[];
  sections: ContentSection[];
  prayer: PrayerSection[];
}

export function parseSermon(rawText: string): SermonSchema {
    const lines = rawText.split("\n").map(l => l.trim()).filter(Boolean);

    const dateLine = lines.find(l => /^\d{1,2}(st|nd|rd|th)?\s+\w+\s+\d{4}|^\w+,\s+\d/.test(l));
    const date = dateLine ?? "Unknown Date";

    const result: SermonSchema = {
      date,
      title: "",
      subtitle: "",
      scripture: [],
      sections: [],
      prayer: []
    }

    let currentState: "title" | "subtitle" | "scripture" | "content" | "prayer" | null = null;
    
    for (let line of lines) {
      if (/^#####\s/.test(line)) {
        currentState = "prayer";
        
        const header = line.replace(/^#####\s/, "");
        
        const existingIndex = result.prayer.findIndex(s => s.header === header);

        if (existingIndex === -1) {
          result.prayer.push({ type: "prayer", header: header, points: [] });
        } else {
          const existing = result.prayer.splice(existingIndex, 1)[0]
          result.prayer.push(existing);
        }

      } else if (/^####\s/.test(line)) {
        currentState = "content";

        const header = line.replace(/^####\s/, "");
        
        const existingIndex = result.sections.findIndex(s => s.header === header);

        if (existingIndex === -1) {
          result.sections.push({ type: "content", header: header, points: [] });
        } else {
          const existing = result.sections.splice(existingIndex, 1)[0]
          result.sections.push(existing);
        }

      } else if (/^###\s/.test(line)) {
        currentState = "scripture";
        
        const reference = line.replace(/^###\s/, "");

        result.scripture.push({ reference, verses: [] });

      } else if (/^##\s/.test(line)) {
        currentState = "subtitle";

        result.subtitle = line.replace(/^##\s/, "");
      } else if (/^#\s/.test(line)) {
        currentState = "title";

        result.title = line.replace(/^#\s/, "");
      } else {
        if (currentState == "prayer") {
          const currentSection = result.prayer[result.prayer.length - 1];

          if (/^\d+\.\s|^-\s/.test(line)) {
            const point = line.replace(/^\d+\.\s|^-\s/, "");
            currentSection.points.push(point);
          } else {
            if (!currentSection.body) currentSection.body = [];
            currentSection.body.push(line);
          }
        } else if (currentState == "content") {
          const currentSection = result.sections[result.sections.length - 1];

          if (/^\d+\.\s|^-\s/.test(line)) {
            const point = line.replace(/^\d+\.\s|^-\s/, "");
            currentSection.points.push(point);
          } else {
            if (!currentSection.body) currentSection.body = [];
            currentSection.body.push(line);
          }
        } else if (currentState == "scripture") {
          const currentScripture = result.scripture[result.scripture.length - 1];

          if (currentScripture) {
            currentScripture.verses.push(line);
          }
        }
      }
    }

    return result;
}