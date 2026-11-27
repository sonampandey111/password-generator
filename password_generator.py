import tkinter as tk
from tkinter import messagebox
import random
import string


def generate_password():
    length = length_var.get()
    if length < 4:
        messagebox.showwarning("Warning", "Password length should be at least 4")
        return

    chars = ""
    if lowercase_var.get():
        chars += string.ascii_lowercase
    if uppercase_var.get():
        chars += string.ascii_uppercase
    if numbers_var.get():
        chars += string.digits
    if symbols_var.get():
        chars += string.punctuation

    if not chars:
        messagebox.showwarning("Warning", "Please select at least one character type")
        return

    password = "".join(random.choice(chars) for _ in range(length))
    password_entry.delete(0, tk.END)
    password_entry.config(fg="black")
    password_entry.insert(0, password)


def copy_password():
    pwd = password_entry.get()
    if not pwd or pwd == "Write password":
        messagebox.showinfo("Info", "Generate a password first")
        return
    window.clipboard_clear()
    window.clipboard_append(pwd)
    messagebox.showinfo("Copied", "Password copied to clipboard!")


def add_placeholder(entry, placeholder_text):
    entry.insert(0, placeholder_text)
    entry.config(fg="grey")

    def on_focus_in(event):
        if entry.get() == placeholder_text:
            entry.delete(0, tk.END)
            entry.config(fg="black")

    def on_focus_out(event):
        if not entry.get():
            entry.insert(0, placeholder_text)
            entry.config(fg="grey")

    entry.bind("<FocusIn>", on_focus_in)
    entry.bind("<FocusOut>", on_focus_out)


if __name__ == "__main__":
    window = tk.Tk()
    window.title("Premium Password Generator")
    window.geometry("450x430")
    window.config(bg="#1e1e2f")

    title_label = tk.Label(
        window,
        text="🔐 Password Generator",
        font=("Arial", 18, "bold"),
        bg="#1e1e2f",
        fg="#f5ba42",
    )
    title_label.pack(pady=10)

    password_entry = tk.Entry(window, font=("Arial", 14), width=28, bd=2, relief="solid")
    password_entry.pack(pady=10)
    add_placeholder(password_entry, "Write password")

    length_var = tk.IntVar(value=12)
    length_frame = tk.Frame(window, bg="#1e1e2f")
    length_frame.pack(pady=5)
    tk.Label(
        length_frame,
        text="Password Length:",
        font=("Arial", 12),
        bg="#1e1e2f",
        fg="white",
    ).pack(side=tk.LEFT)
    tk.Spinbox(
        length_frame,
        from_=4,
        to=32,
        textvariable=length_var,
        width=5,
        font=("Arial", 12),
    ).pack(side=tk.LEFT, padx=5)

    lowercase_var = tk.BooleanVar(value=True)
    uppercase_var = tk.BooleanVar(value=True)
    numbers_var = tk.BooleanVar(value=True)
    symbols_var = tk.BooleanVar(value=True)

    options_frame = tk.Frame(window, bg="#1e1e2f")
    options_frame.pack(pady=10)
    tk.Checkbutton(
        options_frame,
        text="Lowercase (a-z)",
        variable=lowercase_var,
        bg="#1e1e2f",
        fg="white",
        selectcolor="#2a2a40",
    ).pack(anchor="w")
    tk.Checkbutton(
        options_frame,
        text="Uppercase (A-Z)",
        variable=uppercase_var,
        bg="#1e1e2f",
        fg="white",
        selectcolor="#2a2a40",
    ).pack(anchor="w")
    tk.Checkbutton(
        options_frame,
        text="Numbers (0-9)",
        variable=numbers_var,
        bg="#1e1e2f",
        fg="white",
        selectcolor="#2a2a40",
    ).pack(anchor="w")
    tk.Checkbutton(
        options_frame,
        text="Symbols (!@#$)",
        variable=symbols_var,
        bg="#1e1e2f",
        fg="white",
        selectcolor="#2a2a40",
    ).pack(anchor="w")

    btn_frame = tk.Frame(window, bg="#1e1e2f")
    btn_frame.pack(pady=15)

    generate_btn = tk.Button(
        btn_frame,
        text="Generate Password",
        font=("Arial", 12, "bold"),
        bg="#f5ba42",
        fg="black",
        command=generate_password,
    )
    generate_btn.pack(side=tk.LEFT, padx=6)

    copy_btn = tk.Button(
        btn_frame,
        text="Copy",
        font=("Arial", 12, "bold"),
        bg="#2a2a40",
        fg="white",
        command=copy_password,
    )
    copy_btn.pack(side=tk.LEFT, padx=6)

    window.mainloop()
