from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.contrib.auth.tokens import PasswordResetTokenGenerator
from uuid import uuid4

# Send verification email
def verify_email(to, user):
    """
    Sends verification email on user signup.

    Args:
        to (str): User's email to which the mail is to be sent.

    Returns:
        Boolean: Returns True when the mail is sent.
    """
    
    token = user.set_token()
    user.save()
    verification = EmailMultiAlternatives(
        'Hello {}'.format(token),
        strip_tags('mail/verify_mail.html'),
        "Micro <micro@byjishnupsamal.ml>",
        [to],
        headers={'Message-ID': '{0}_{1}'.format(token, to)},
    )
    html_content = render_to_string('mail/verify_mail.html', context={'token': token,'to': to})
    verification.attach_alternative(html_content, "text/html")
    verification.send()
    # print('Verification Email sent to {}'.format(to))
    return True

def welcome_email(to):
    token = str(uuid4())
    welcome = EmailMultiAlternatives(
        'Hello {}'.format(token),
        strip_tags('mail/welcome.html'),
        "Micro <micro@byjishnupsamal.ml>",
        [to],
        headers={'Message-ID': '{0}_{1}'.format(token, to)},
    )
    html_content = render_to_string('mail/welcome.html', context={'token': token,'to': to})
    welcome.attach_alternative(html_content, "text/html")
    welcome.send()
    return True