import discord
from discord.ext import commands
import asyncio
from decouple import config
from modules.auth import user_login
import logging

logger = logging.getLogger('discord')
logger.setLevel(logging.DEBUG)
handler = logging.FileHandler(filename='discord.log', encoding='utf-8', mode='w')
handler.setFormatter(logging.Formatter('%(asctime)s:%(levelname)s:%(name)s: %(message)s'))
logger.addHandler(handler)

bot = commands.Bot(command_prefix='mu', help_command=commands.DefaultHelpCommand())
auth = bot.create_group("auth", "Authenticate a user")

@bot.event
async def on_ready():
    print(f'Logged in as {bot.user}')

@bot.slash_command(name='test', description='Command to test Micro Bot')
async def test(ctx):
    await ctx.respond('Test Command')
    
@bot.slash_command(name='hi', description='Hi')
async def hi(ctx):
    await ctx.respond(f'Hi {ctx.author.mention}')
    
@auth.command(description='Login a User')
async def login(ctx, email, password): 
    user_login(email, password)
    access = None
    with open('data.json', 'r') as file:
        print(file.read())
        # access = dict(file.read())[access]
    await ctx.respond('Logged in...')

@auth.command(description='Logout a User')
async def logout(ctx):
    await ctx.respond('Logging out...')

bot.run(config('BOT_TOKEN'))