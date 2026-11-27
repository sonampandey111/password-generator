# Password Generator (Python Tkinter + Web)

A secure random password generator developed in **Python (Tkinter)** with configurable length and character composition (`a-z`, `A-Z`, `0-9`, symbols), paired with an interactive web demo.

- **GitHub Repository:** https://github.com/sonampandey111/password-generator
- **Live Web Demo:** https://sonampandey111.github.io/password-generator/

---

## Features

- **Configurable Length:** Generate passwords from 4 to 32 characters.
- **Customizable Composition:** Toggle lowercase letters (`a-z`), uppercase letters (`A-Z`), numbers (`0-9`), and symbols (`!@#$`).
- **One-Click Copy & Validation:** Warns when length `< 4` or no character type is selected, and copies generated passwords cleanly.
- **Web Demo Modes:** Supports Random Characters, Passphrase, and Hybrid password generation with real-time entropy estimation.

---

## Run the Python Desktop App

```bash
python password_generator.py
```

*(Uses Python's built-in `tkinter`, `random`, and `string` modules — no external packages required.)*
