
export function emailValidator(email: string): [boolean, string] {
    const re = /\S+@\S+\.\S+/;
    if (!email) return [false, "Email can't be empty."];
    if (!re.test(email)) return [false, 'Ooops! We need a valid email address.'];
    return [true, ''];
}

export function passwordValidator(password: string, re_password: string, skip: boolean = true): [boolean, string] {
    if (!password) return [false, "Password can't be empty."];
    if (!skip && (password != re_password)) return [false, "Password doesn't match"];
    if (password.length < 5) return [false, 'Password must be at least 5 characters long.'];
    return [true, ''];
}

export function nameValidator(name: string, skip: boolean = true): [boolean, string] {
    if (!name) return [false, "Name can't be empty."];
    if (name.length < 2) return [false, 'Password must be at least 2 characters long.'];
    return [true, ''];
}