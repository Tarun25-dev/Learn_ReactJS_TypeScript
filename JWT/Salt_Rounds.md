# Salt Rounds

The 10 in brcypt.hash(password, 10) represents the Salt Rounds (Cost Factor).

10: No.of salt rounds

# How does it work?
bcrypt uses an exponential cost factor `work factor = 2^10 = 1024`

Computational Work means how much processing time and CPU effort your server needs to generate a password hash.

1. Lower computational work: `bcrypt.hash(password, 8)`

- Computer performs less processing.
- Password hashing finishes faster.
- Attackers can also try more password guesses per second if they steal the hashes.

2. Higher Computational work: `bcrypt.hash(password, 12)`

- Computer performs more processing.
- Password hashing takes longer.
- Attackers need more time to test password guesses.

|Salt rounds|Relative work|processing|
|-----------|-------------|----------|
|8|256|Less|
|9|512|More|
|10|1024|More|
|11|2048|More|
|12|4096|Much more|
